import { Button, Card, PageHeader, Section } from '../components/ui.jsx'

export default function YourData() {
  return (
    <>
      <PageHeader eyebrow="Your data" title="Watch your data die">
        Fear of what's on an old phone is the number one reason it stays in the drawer. Here's exactly what happens to
        yours.
      </PageHeader>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="text-3xl" aria-hidden="true">🔒</p>
            <h2 className="mt-3 text-xl font-bold">Sealed from your door</h2>
            <p className="mt-2 text-slate">
              Your bag is tamper-evident and has a unique number. If the seal is broken when it reaches us, we tell you and
              shred everything in it.
            </p>
          </Card>
          <Card>
            <p className="text-3xl" aria-hidden="true">🎥</p>
            <h2 className="mt-3 text-xl font-bold">Opened on camera</h2>
            <p className="mt-2 text-slate">
              Bags are opened under CCTV at our hub. Each device is logged against your bag number before anyone touches it.
            </p>
          </Card>
          <Card>
            <p className="text-3xl" aria-hidden="true">🧽</p>
            <h2 className="mt-3 text-xl font-bold">Certified wipe</h2>
            <p className="mt-2 text-slate">
              Devices that will be reused are erased with certified data-erasure software that overwrites everything. The
              software produces a report for each device.
            </p>
          </Card>
          <Card>
            <p className="text-3xl" aria-hidden="true">💥</p>
            <h2 className="mt-3 text-xl font-bold">Or shredded</h2>
            <p className="mt-2 text-slate">
              If a device can't be wiped (dead, locked or damaged), its storage is physically destroyed. No storage chip
              leaves our hub in one piece.
            </p>
          </Card>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold uppercase">Your proof</h2>
            <p className="mt-4 text-lg text-white/80">For every device that can hold data, you get:</p>
            <ul className="mt-5 space-y-3 text-lg">
              <li>✔ A certificate with the device, serial number, date and method</li>
              <li>✔ A short video of it being wiped or shredded</li>
              <li>✔ A record you can download any time from your account</li>
            </ul>
          </div>
          <Card>
            <p className="label text-slate">Certificate of data destruction</p>
            <dl className="mt-4 space-y-2 font-tech text-sm">
              <div className="flex justify-between gap-4"><dt className="text-slate">Bag</dt><dd>BD-000123</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate">Device</dt><dd>Apple iPhone (example)</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate">Serial</dt><dd>F2L•••••••Q</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate">Method</dt><dd>Certified erasure</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-slate">Result</dt><dd className="text-green-700">Verified ✔</dd></div>
            </dl>
            <p className="mt-4 text-xs text-slate">Example layout. Your real certificate is emailed after your bag is processed.</p>
          </Card>
        </div>
      </Section>

      <Section tone="blush">
        <h2 className="text-3xl font-bold uppercase">Want your photos back first?</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate">
          Tick <strong className="text-ink">photo rescue</strong> when you order. If you give us the phone's passcode, we
          copy your photos to a private download link that expires after 30 days, then wipe the phone. Nobody looks through
          them, and the copy is deleted when the link expires.
        </p>
        <h3 className="mt-10 text-2xl font-bold">Do this before you post, if you can</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          <li className="rounded-lg border-2 border-ink bg-white p-4">Back up anything you want to keep</li>
          <li className="rounded-lg border-2 border-ink bg-white p-4">Sign out of iCloud or Google (turn off Find My)</li>
          <li className="rounded-lg border-2 border-ink bg-white p-4">Factory reset, if the device still turns on</li>
          <li className="rounded-lg border-2 border-ink bg-white p-4">Remove SIM and memory cards</li>
        </ul>
        <p className="mt-4 text-slate">Can't do any of that? Send it anyway. That's what we're here for.</p>
        <Button to="/get-a-bag" className="mt-8">Get your free bag</Button>
      </Section>
    </>
  )
}
