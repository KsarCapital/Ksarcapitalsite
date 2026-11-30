import Head from 'next/head'
import Link from 'next/link'

const facts = [
  'Founded in 1998',
  'Private Canadian incorporation company',
  'Office in Toronto (headquarter)',
  'Our Company is tri-lingual',
  'Said Rossi is the managing director and founder of the company',
  'He obtained a Computer Science degree from Metz University in France',
  "He has over 24 years' experience in Financial Institution and other with a particular focus on technology",
  'His list of former clients includes investment banks, fund managers, Capital Market traders and others'
]

export default function About() {
  return (
    <>
      <Head>
        <title>About Ksar Capital | Our Story</title>
        <meta name="description" content="Learn about Ksar Capital, an independent Canadian IT consulting firm founded in 1998." />
      </Head>
      <header className="page-heading">
        <p className="eyebrow">About Ksar Capital</p>
        <h1>Independent expertise, built on experience.</h1>
        <p className="lead">A Canadian technology consulting firm combining practical delivery with deep financial-industry knowledge.</p>
      </header>

      <section className="about-overview" aria-labelledby="quick-facts-heading">
        <div>
          <p className="eyebrow">Our background</p>
          <h2 id="quick-facts-heading">Quick facts</h2>
          <ul className="facts-list">
            {facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        </div>
        <img className="about-image" src="/images/Skyscrapers-shown-from-view-looking-up.jpg" alt="Skyscrapers viewed from below" />
      </section>

      <section className="section-block" aria-label="Our culture, strategy, and careers">
        <div className="card-grid three-columns">
          <article className="content-card"><h2>Company Culture</h2><p>Ksar Capital is the same within as it is for our clients: straight-forward and quick in delivering solutions.</p><p>We carefully balance the freedom needed for innovation ensuring the strength and scope our customers depend on.</p></article>
          <article className="content-card"><h2>Company Strategy</h2><p>Ksar Capital provides affordable services in information technology and software development tailored to the needs of our customers.</p><p>Meanwhile, our team has extensive knowledge in the financial industry. It is the combination of technical, financial and other industries that enables Ksar Capital to bring robust, adaptable and highly innovative solutions to market quickly.</p></article>
          <article className="content-card"><h2>Working for Ksar Capital</h2><p>Our door is always open for talented people. If you think you have something to add, get in touch.</p><Link className="text-link" href="/contact">Contact us about opportunities <span aria-hidden="true">→</span></Link></article>
        </div>
      </section>
    </>
  )
}
