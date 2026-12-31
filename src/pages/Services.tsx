import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import ServicesSection from "@/components/ServicesSection";
import CloseSection from "@/components/CloseSection";
import offer from "@/data/offer.json";

const blocks = [
  {
    id: "search",
    title: "On-page SEO, GEO and AEO",
    lede: "For the articles we write and the ones you already have. We make each article rankable in Google (SEO), quotable by generative AI engines (GEO) and answer-ready for snippets and assistants (AEO).",
    get: [
      "Search-intent mapping and heading architecture",
      "Answer-first blocks, FAQ and definition structure for answer engines",
      "Schema.org JSON-LD that mirrors the visible article",
      "Primary sources, dates and author signals that make an article citable",
      "Citation checks across ChatGPT, Perplexity, Gemini and Claude, with prompts and dates recorded",
    ],
    note: "You receive an edited file or a change list, a Schema draft and a citation-test record, with 2 revision rounds within 14 days. We work one article at a time and do not do full-site audits or technical SEO programmes.",
  },
  {
    id: "articles",
    title: "Research-led articles",
    lede: "Long-form fintech, payments and AI-security articles, researched to primary sources and edited by a person, delivered ready to publish with the on-page SEO, GEO and AEO already built in.",
    get: [
      "Primary-source research and a source ledger for every claim",
      "An original angle that adds information other articles lack",
      "Written and edited by a person, with AI used only for research support",
      "Delivered as a Google Doc, or as a coded HTML/CSS page with Schema",
      "Terms, scope and revisions agreed in writing before work starts",
    ],
    note: "You receive a Google Doc or coded page with its source ledger, with 2 revision rounds within 14 days. Available as a single article or a monthly series. Already have writers? Send us their draft for a Claim Audit.",
  },
  {
    id: "strategy",
    title: "Content strategy",
    lede: "Which articles to publish, in what order, and why. Built around what your buyers search and what AI engines already cite.",
    get: [
      "A topic map tied to search intent in your niche",
      "A gap review of what already ranks and what AI engines already quote",
      "A content calendar built around claims you can back with evidence",
      "Briefs that any writer can follow, ours or yours",
    ],
    note: "You receive a topic map, gap review, calendar and briefs as a Google Doc or Sheet, with 2 revision rounds within 14 days. Available on its own or as the first step of a monthly series.",
  },
  {
    id: "article-check",
    title: "Article Check",
    lede: "Free, and the easiest way to start. Send one article and see the work before you commit to anything.",
    get: [
      "The 10 riskiest claims in one published article, checked against primary sources",
      "A small test of whether ChatGPT, Perplexity, Gemini and Claude cite it, including whether their crawlers can read the page, with prompts and dates recorded",
      "A check that your Schema matches the visible article",
      "A one-page scorecard within 5 working days, yours to keep",
    ],
    note: "We take 2 a month, because each one is done by hand. One published article per request.",
  },
];

const agencyGet = [
  "A one-page lane sheet that sets out who owns what, shared with your SEO team at the start",
  "A site-readiness checklist for your SEO team: crawler access, server-rendered HTML, template Schema, canonicals and author pages",
  "Articles delivered in your agency's format, with draft access only. We never publish to your site",
  "Anything we find about your wider site goes to your SEO team first. We do not offer or pitch site-wide SEO",
  "A first article as a pilot, so everyone sees the workflow before any commitment", "A claim check for drafts your team already wrote: a source ledger and fix list within 3 working days, priced as a Claim Audit",
];
const agencyNote =
  "You pay us directly. If your SEO team is slow to reply, your article does not wait: we give you the checklist to forward. We measure whether an article is cited, not how much traffic AI search sends, so attribution stays with your SEO team's reporting.";

const faqs = [
  { q: "What is a source ledger?", a: "A list of every statistic, date and quote in an article, with its primary source, the date of that source and what it does and does not prove. It ships with the article, so anyone can check it." },
  { q: "Do you do full-site SEO audits?", a: "No. We work at article level: the article, its structure, its Schema and whether it gets cited. If you need a full-site technical audit, we will say so, and we will work alongside the SEO team or agency you already have, or point you to a specialist if you have none." },
  { q: "We already have an SEO agency. Can you work with them?", a: "Yes, and it is how we prefer to work. Your agency keeps strategy, technical SEO, links, publishing and reporting. We take the article: research, claim verification, structure, on-page SEO, a Schema draft and citation tests. A one-page lane sheet sets out who owns what, and we only ever need draft access." },
  { q: "Will you try to replace our agency or sell us site-wide SEO?", a: "No. We do not offer site-wide or technical SEO. If we find an issue elsewhere on your site, it goes to your SEO team first, and that work stays with them." },
  { q: "Do you guarantee rankings or AI citations?", a: "No. We test four things and report what we see: every claim is checked against its source, the article structure is correct, the Schema matches the visible page, and a fixed set of prompts is asked across ChatGPT, Perplexity, Gemini and Claude. AI answers vary between runs, so each prompt is repeated several times and we report how many runs cited the article, misses included. We record whether the article's URL was cited, the brand was mentioned or the brand was recommended. We measure whether an article is cited, not how much traffic AI search sends." },
  { q: "Do you use AI to write the articles?", a: "We use AI tools for research support and workflow efficiency. The argument, structure and final wording are written and edited by a person, and every claim is checked against its source before it goes in." },
  { q: "What do you need from us to start?", a: "A topic or an existing article, who it is for, and anything proprietary you want us to cite. For an Article Check, one URL is enough." },
  { q: "How is pricing set?", a: "Starting prices are listed on this page under Levels and starting prices. Your written scope fixes the final price before any work starts." },
  { q: "Is there a long contract?", a: "No. Monthly plans run month to month, with 14 days' written notice to stop. Terms are agreed in writing before any work starts." },
  { q: "Who owns the finished articles?", a: "You do. Ownership of the deliverables transfers to you once the final payment has cleared." },
];

const Services = () => (
  <>
    <PageMeta route="services" crumb="Services" />
    <Navbar />
    <main id="main" tabIndex={-1} className="rd-page focus:outline-none">
      <section className="st-top">
        <div className="rd-wrap">
          <p className="st-eyebrow">Services</p>
          <h1>On-page SEO, GEO and AEO, built into research-led articles.</h1>
          <p className="st-lede">
            Three services and one free way to start, all at article level. Our focus is AI agents that touch money and data: payments, disputes, access and security.
          </p>
        </div>
      </section>

      <section className="rd-sec" style={{ paddingTop: 40 }}>
        <div className="rd-wrap">
          {blocks.map((b) => (
            <div key={b.id} id={b.id} className="st-blk">
              <div>
                <h2>{b.title}</h2>
                <p className="st-lede">{b.lede}</p>
              </div>
              <div>
                <h3>What you get</h3>
                <ul className="rd-hl">
                  {b.get.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="st-small">{b.note}</p>
                <div className="rd-btns" style={{ margin: "20px 0 0" }}>
                  <a className="rd-b1" href="/contact" data-aw-cta="services-check">Get a free Article Check</a>
                </div>
              </div>
            </div>
          ))}

          <div id="agency" className="st-blk">
            <div>
              <h2>Works with your SEO agency</h2>
              <p className="st-lede">
                Already have an SEO agency or an in-house SEO team? We work inside their process, never around it. They keep your site strategy, technical SEO, links, publishing and reporting. We take the article.
              </p>
            </div>
            <div>
              <h3>What you get</h3>
              <ul className="rd-hl">
                {agencyGet.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
              <p className="st-small">{agencyNote}</p>
              <div className="rd-btns" style={{ margin: "20px 0 0" }}>
                <a className="rd-b1" href="/contact">Get a free Article Check</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="levels" className="rd-sec">
        <div className="rd-wrap">
          <div className="rd-hd">
            <h2 className="rd-big">Levels and starting prices</h2>
            <p>{offer.intro}</p>
          </div>
          <div className="st-eng">
            {offer.levels.map((l) => (
              <div key={l.name}>
                <h3>{l.name}</h3>
                <p><strong>{l.price}</strong> · {l.time}</p>
                <p>{l.get}</p>
              </div>
            ))}
          </div>
          <p className="st-small" style={{ marginTop: 28, maxWidth: "44em" }}>{offer.terms}</p>
          <h3 style={{ marginTop: 48, marginBottom: 12 }}>{offer.depthTitle}</h3>
          <ul className="rd-hl">
            {offer.depth.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p style={{ marginTop: 28 }}>
            <a href="/proof" data-aw-cta="proof-services" className="underline underline-offset-4">See a sample project, from brief to measurement plan</a>.
          </p>
        </div>
      </section>

      <section id="buyers" className="rd-sec rd-sand">
        <div className="rd-wrap">
          <div className="rd-hd">
            <h2 className="rd-big">Who hires us, and when</h2>
            <p>{offer.value}</p>
          </div>
          <div className="st-eng">
            {offer.buyers.map((b) => (
              <div key={b.who}>
                <h3>{b.who}</h3>
                <p><strong>When:</strong> {b.when}</p>
                <p>{b.start}</p>
              </div>
            ))}
          </div>
          <h3 style={{ marginTop: 48, marginBottom: 12 }}>{offer.stepsTitle}</h3>
          <ul className="rd-hl">
            {offer.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesSection title="The techniques behind the work" />

      <section className="rd-sec rd-sand">
        <div className="rd-wrap">
          <h2 className="rd-big" style={{ marginBottom: 40 }}>Questions, answered</h2>
          <div className="st-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CloseSection />
    </main>
    <Footer />
  </>
);

export default Services;
