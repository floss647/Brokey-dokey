import { Button, PageHeader, Section } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="This page is broken" />
      <Section>
        <p className="text-lg text-slate">Unlike your old phone, we can't fix this one. Try the homepage.</p>
        <Button to="/" className="mt-6">Go home</Button>
      </Section>
    </>
  )
}
