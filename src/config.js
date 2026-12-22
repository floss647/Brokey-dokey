// Launch settings. Change these in one place before going live.

export const SITE = {
  name: 'BrokeyDokey',
  tagline: "Don't bin it. Earn from it.",
  // Use a business inbox, not a personal one.
  contactEmail: 'hello@brokeydokey.com',
  url: 'https://brokeydokey.com',
}

export const DRAW = {
  // First monthly draw. Keep this honest: show the prize you will actually pay.
  firstPrize: 1000,
  // ISO date-time (UK time) when the first draw closes.
  closes: '2027-01-31T23:59:00+00:00',
  // Share of resale income that goes into the prize pot once volume builds.
  prizeShare: 0.2,
  // Set to false until a gambling-law solicitor has signed off the rules.
  rulesApproved: false,
}

// Tickets per item handed in. Higher-value kit earns more.
export const TICKETS = {
  phone: 5,
  tablet: 5,
  laptop: 5,
  console: 5,
  computer: 3,
  smartwatch: 3,
  camera: 3,
  other: 1, // cables, chargers, remotes, headphones, anything else
}

// Free entry route (no device needed). UK law expects free entrants to be treated
// the same as everyone else, so this matches the most tickets one item can earn.
// Confirm the exact numbers with your solicitor.
export const FREE_ENTRY = {
  tickets: 5,
  limit: 'one free entry per person per day',
}

// Postcode districts where van collection rounds run.
// Everyone else can still post a bag for free from a parcel locker or post office.
// Example: ['BS6', 'BS7', 'BS3']
export const COLLECTION_AREAS = []

// Day of the week each area is collected, e.g. { BS6: 'Thursday' }
export const COLLECTION_DAYS = {}
