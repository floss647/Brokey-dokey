// POST /.netlify/functions/scan-drawer
// Body: { image: <base64 JPEG/PNG/WebP>, mediaType: "image/jpeg" }
// Returns the devices Claude can see in a photo of someone's tech drawer,
// a rough value range, and how many draw tickets the bag would earn.
//
// Needs ANTHROPIC_API_KEY set in Netlify: Site configuration > Environment variables.

import Anthropic from '@anthropic-ai/sdk'
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import { z } from 'zod'
import { TICKETS } from '../../src/config.js'

const CATEGORIES = ['phone', 'tablet', 'laptop', 'console', 'computer', 'smartwatch', 'camera', 'other']
const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_BASE64_LENGTH = 5_500_000 // about 4MB of image data

// Anything we think is worth at least this much gets a cash offer option.
const CASH_OFFER_THRESHOLD_GBP = 30

const ScanResult = z.object({
  contains_electronics: z.boolean(),
  items: z.array(
    z.object({
      name: z.string(),
      category: z.enum(CATEGORIES),
      likely_model: z.string(),
      condition: z.enum(['looks_ok', 'damaged', 'unknown']),
      quantity: z.number().int(),
      value_low_gbp: z.number().int(),
      value_high_gbp: z.number().int(),
      holds_personal_data: z.boolean(),
    }),
  ),
  summary: z.string(),
})

const SYSTEM_PROMPT = `You look at photos of people's drawers, boxes and piles of old electronics for BrokeyDokey, a UK e-waste collection service.

List every electronic item you can see. Group identical small items (for example "4 x USB cables") into one entry with a quantity.

For each item:
- name: a short plain name a normal person would recognise, e.g. "iPhone with cracked screen", "Box of chargers".
- category: phone, tablet, laptop, console, computer (desktops, monitors, all-in-ones), smartwatch, camera, or other (cables, chargers, remotes, headphones, routers, anything else).
- likely_model: your best guess at make and model, or "Unknown" if you can't tell. Don't invent detail you can't see.
- condition: "damaged" only if damage is visible, "looks_ok" if it looks intact, otherwise "unknown".
- quantity: how many of that item.
- value_low_gbp / value_high_gbp: what a UK trade buyer would pay per unit today for a used, untested item in that condition, in whole pounds. Be conservative. Old cables and chargers are usually worth 0. Assume the device may not work.
- holds_personal_data: true for anything that can store photos, messages, accounts or files (phones, tablets, laptops, computers, consoles, smartwatches, cameras with cards, hard drives, USB sticks, SD cards).

If the photo shows no electronics, set contains_electronics to false and return an empty items list.

summary: one friendly sentence about the haul, in UK English, with no prices.`

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'Use POST.' })

  if (!process.env.ANTHROPIC_API_KEY) {
    return json(503, { error: 'The scanner is not switched on yet. You can still order a free bag.' })
  }

  let body
  try {
    body = await req.json()
  } catch {
    return json(400, { error: 'Send JSON with an image field.' })
  }

  const { image, mediaType = 'image/jpeg' } = body || {}
  if (typeof image !== 'string' || image.length === 0) return json(400, { error: 'No photo received.' })
  if (image.length > MAX_BASE64_LENGTH) return json(413, { error: 'That photo is too big. Try a smaller one.' })
  if (!MEDIA_TYPES.includes(mediaType)) return json(400, { error: 'Use a JPEG, PNG or WebP photo.' })

  const client = new Anthropic()

  let response
  try {
    response = await client.beta.messages.parse({
      model: 'claude-opus-5-6',
      max_tokens: 16000,
      output_config: {
        effort: 'low', // a quick look is enough here, and keeps the wait short
        format: betaZodOutputFormat(ScanResult),
      },
      // If a request is ever declined, the API retries it on a fallback model.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
            { type: 'text', text: 'What electronics are in this photo?' },
          ],
        },
      ],
    })
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return json(429, { error: 'The scanner is busy. Try again in a minute.' })
    }
    if (error instanceof Anthropic.BadRequestError) {
      return json(400, { error: 'That photo could not be read. Try another one.' })
    }
    if (error instanceof Anthropic.APIError) {
      console.error('Anthropic API error', error.status, error.message)
      return json(502, { error: 'The scanner had a problem. Try again shortly.' })
    }
    console.error('Scan failed', error)
    return json(500, { error: 'Something went wrong. Try again shortly.' })
  }

  if (response.stop_reason !== 'end_turn' || !response.parsed_output) {
    console.error('Scan returned no usable output', response.stop_reason)
    return json(502, { error: 'The scanner could not make sense of that photo. Try a clearer one.' })
  }

  const result = response.parsed_output
  const items = result.items.map((item) => {
    const quantity = Math.max(1, item.quantity)
    const low = Math.max(0, item.value_low_gbp)
    const high = Math.max(low, item.value_high_gbp)
    const ticketsEach = TICKETS[item.category] ?? TICKETS.other
    return {
      ...item,
      quantity,
      value_low_gbp: low,
      value_high_gbp: high,
      tickets: ticketsEach * quantity,
      cash_offer_possible: low >= CASH_OFFER_THRESHOLD_GBP,
    }
  })

  return json(200, {
    contains_electronics: result.contains_electronics && items.length > 0,
    summary: result.summary,
    items,
    totals: {
      items: items.reduce((n, i) => n + i.quantity, 0),
      tickets: items.reduce((n, i) => n + i.tickets, 0),
      value_low_gbp: items.reduce((n, i) => n + i.value_low_gbp * i.quantity, 0),
      value_high_gbp: items.reduce((n, i) => n + i.value_high_gbp * i.quantity, 0),
      data_devices: items.filter((i) => i.holds_personal_data).reduce((n, i) => n + i.quantity, 0),
    },
  })
}
