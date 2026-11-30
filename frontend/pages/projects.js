import Head from 'next/head'

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects &amp; Expertise | Ksar Capital</title>
        <meta name="description" content="Explore Ksar Capital's financial technology, software delivery, and regulatory expertise." />
      </Head>
      <header className="page-heading">
        <p className="eyebrow">Projects and expertise</p>
        <h1>Technology expertise for financial operations.</h1>
        <p className="lead">Our consulting resources draw on years of industry experience across vendor platforms supporting front, middle, and back-office operations.</p>
      </header>

      <section className="expertise-overview" aria-labelledby="front-middle-back-heading">
        <div>
          <h2 id="front-middle-back-heading">Front, middle, and back office</h2>
          <p>System Configuration, Process Evaluation, Proprietary Pricing Models, Market Limit and Risk Simulation, Collateral Management, Value at Risk, and similar Risk Analysis, Risk Matrices, Market Data, Vendor Integration, Asset Mix, Profit and Loss Analysis, Financial Static Data, Trade Interfaces and Capture, Trade Workflows and Formulas, Payments and Confirmations, IBM RiskWatch, Infinity, Simcorp, Markitwire, Investran, Clearwater, Eagle-pace, K2, Bloomberg, Efront, Workflow Automation, Imatch, Matrix, Findur, Request for proposal</p>
        </div>
        <img className="projects-divider" src="/images/Horizontal-line-filled-circle.png" alt="Abstract technology illustration" />
      </section>

      <section className="section-block" aria-label="Technical skills, regulation, and clients">
        <div className="card-grid three-columns">
          <article className="content-card"><h2>Technical Expertise</h2><p>Java, J2EE, DOT-NET, C++-VC++, AI, ML, MVC, C#, Python, Data Warehousing/ETL, Database Developer, DBAs, Unix, Shell, Pascal, scripting, Web/Internet, Embedded System, Cloud Big Data, Cloud computing Other/Multiple Skills</p></article>
          <article className="content-card"><h2>Regulatory</h2><p>RDARR, Volcker, EMIR, Dodd-Frank, Basel, CFTC, FRTB, ISDA, MiFID, Consolidated Audit Trial, UMR</p></article>
          <article className="content-card clients-card"><h2>Our Clients</h2><img src="/images/OurClient.png" alt="Ksar Capital client organizations" /></article>
        </div>
      </section>
    </>
  )
}
