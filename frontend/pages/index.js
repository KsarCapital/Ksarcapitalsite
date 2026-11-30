import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Ksar Capital | Technology Consulting</title>
        <meta name="description" content="Independent technology and IT consulting, financial systems expertise, and tailored software services from Ksar Capital." />
      </Head>
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">Independent technology consulting · Toronto · Since 1998</p>
          <h1>Technology that moves business forward.</h1>
          <p className="lead">Ksar Capital can help optimize your business operations and technology platforms, serve clients more effectively, consolidate costs, and increase competitive advantage.</p>
          <div className="button-row">
            <Link className="button button-primary" href="/projects">Explore our expertise</Link>
            <Link className="button button-secondary" href="/contact">Talk to our team</Link>
          </div>
          <p className="contact-inline"><a href="mailto:info@ksarcapital.com">info@ksarcapital.com</a><span aria-hidden="true"> · </span><a href="tel:+14165674050">416-567-4050</a></p>
        </div>
        <img className="hero-image" src="/images/Person-pointing-at-paper.jpg" alt="Business professional reviewing information" />
      </section>

      <section className="intro-band" aria-label="Company introduction">
        <div><strong>28+</strong><span>years of experience</span></div>
        <p>Independent software and IT consulting, built around practical outcomes and long-term client relationships.</p>
      </section>

      <section className="section-block" aria-labelledby="services-heading">
        <div className="section-heading">
          <p className="eyebrow">How we help</p>
          <h2 id="services-heading">Experience for complex business needs</h2>
        </div>
        <div className="card-grid three-columns">
          <article className="content-card">
            <span className="card-number" aria-hidden="true">01</span>
            <h3>Who We Are</h3>
            <p>Founded in 1998, Ksar Capital delivers IT consulting services. Ksar Capital is an independent software and IT consulting firm. We create customized applications and effective system support as well as a comprehensive range of information management and IT services for a broad range of business needs.</p>
            <Link className="text-link" href="/about">Learn about Ksar Capital <span aria-hidden="true">→</span></Link>
          </article>
          <article className="content-card">
            <span className="card-number" aria-hidden="true">02</span>
            <h3>Projects</h3>
            <p>Specializing in software development, production support, project leadership, business analysis, product customization and integration, our consulting resources draw on years of industry experience across a broad range of vendor platforms supporting front, middle, and back office operations.</p>
            <Link className="text-link" href="/projects">Explore our expertise <span aria-hidden="true">→</span></Link>
          </article>
          <article className="content-card">
            <span className="card-number" aria-hidden="true">03</span>
            <h3>What We Do</h3>
            <p>We help our clients achieve their business objectives and maximize their return on IT investments by working in partnership and providing an industry-leading range of consulting and professional services tailored to customer needs and budgets. Being a Microsoft Partner is very important to us as it underpins our real-world expertise and experience of delivering Microsoft technology solutions.</p>
            <img className="partner-logo" src="/images/MSlogo.png" alt="Microsoft Partner" />
          </article>
        </div>
      </section>

      <section className="image-banner" aria-label="Ksar Capital works with clients on technology and business challenges">
        <img src="/images/Skyscrapers-shown-from-view-looking-up.jpg" alt="Modern city skyscrapers viewed from below" />
        <div><p className="eyebrow">Practical expertise. Personal partnership.</p><h2>Bring your next technology challenge into focus.</h2><Link className="button button-light" href="/contact">Contact Ksar Capital</Link></div>
      </section>
    </>
  )
}
