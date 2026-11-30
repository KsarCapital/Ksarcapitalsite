import Head from 'next/head'

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Ksar Capital</title>
        <meta name="description" content="Contact Ksar Capital in Toronto for technology and IT consulting services." />
      </Head>
      <header className="page-heading">
        <p className="eyebrow">Start a conversation</p>
        <h1>Contact Ksar Capital</h1>
        <p className="lead">Tell us about your business or technology challenge. We would be glad to hear from you.</p>
      </header>
      <section className="contact-layout" aria-label="Contact information and location">
        <div className="contact-card">
          <h2>Get in touch</h2>
          <p>Information: reach Ksar Capital by email or phone.</p>
          <p><a className="contact-method" href="mailto:info@ksarcapital.com"><span>Email</span>info@ksarcapital.com</a></p>
          <p><a className="contact-method" href="tel:+14165674050"><span>Phone</span>416-567-4050</a></p>
          <p className="muted-copy">Ksar Capital is a privately incorporated Canadian company with its head office in Toronto.</p>
        </div>
        <figure className="contact-map-frame">
          <img src="/images/Kcmap.png" alt="Map showing Ksar Capital's location" />
          <figcaption>Toronto, Canada</figcaption>
        </figure>
      </section>
    </>
  )
}
