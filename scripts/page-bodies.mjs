// Hand-written HTML mirrors of the React pages, read by prerender.mjs.
// Crawlers that do not run JavaScript (most AI bots) see exactly this text.
// If you change visible copy in a React page, change the matching string here in the same edit.

import { readFileSync } from "node:fs";

const dataFile = (name) => readFileSync(new URL(`../src/data/${name}`, import.meta.url), "utf8");
const offer = JSON.parse(dataFile("offer.json"));

const EMAIL = "ashutosh@ashutoshwrites.in";
const LINKEDIN = "https://www.linkedin.com/in/ashutosh-mahapatra023";

export function articlePath(seo, key) {
  return seo.routes[key].path;
}

/** Every article, in the order of src/data/posts.ts. The author page and its ItemList schema use this order. */
export const ARTICLE_KEYS = ["aiPersonalFinance2026", "humanCreativityVsAi", "byoaShadowAi", "visaAgenticCommerceDisputes"];

const list = (items) => `<ul>\n${items.map((i) => `    <li>${i}</li>`).join("\n")}\n  </ul>`;

const nav = `
<header>
  <nav aria-label="Primary">
    <a href="/">AshutoshWrites</a>
    <ul>
      <li><a href="/services">Services</a></li>
      <li><a href="/method">Method</a></li>
      <li><a href="/work">Work</a></li>
      <li><a href="/research">Research</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/author/ashutosh-mahapatra">Author</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/contact">Free Article Check</a></li>
    </ul>
  </nav>
</header>`;

const footer = `
<footer>
  <nav aria-label="Explore">
    <p>Explore</p>
    <ul>
      <li><a href="/services">Services</a></li>
      <li><a href="/method">Method</a></li>
      <li><a href="/work">Work</a></li>
      <li><a href="/proof">Sample project</a></li>
      <li><a href="/research">Research</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/author/ashutosh-mahapatra">Author</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nav>
  <nav aria-label="Services">
    <p>Services</p>
    <ul>
      <li><a href="/services#search">On-page SEO, GEO &amp; AEO</a></li>
      <li><a href="/services#articles">Research-led articles</a></li>
      <li><a href="/services#strategy">Content strategy</a></li>
      <li><a href="/contact">Free Article Check</a></li>
    </ul>
  </nav>
  <nav aria-label="Connect">
    <p>Connect</p>
    <ul>
      <li><a href="mailto:${EMAIL}">Email</a></li>
      <li><a href="${LINKEDIN}">LinkedIn</a></li>
    </ul>
  </nav>
  <nav aria-label="Legal">
    <ul>
      <li><a href="/privacy-policy">Privacy Policy</a></li>
      <li><a href="/terms-of-use">Terms of Use</a></li>
    </ul>
  </nav>
  <p>&copy; ${new Date().getFullYear()} Ashutosh Mahapatra, Bhubaneswar, Odisha, India</p>
</footer>`;

const wrap = (main) => `${nav}\n<main>\n${main}\n</main>${footer}`.trim();

const close = `
  <section>
    <h2>Send us one article. We&rsquo;ll check its 10 riskiest claims.</h2>
    <p>Two free Article Checks each month. You get a one-page scorecard of what we found, whether or not we ever work together.</p>
    <p><a href="/contact">Get a free Article Check</a> <a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </section>`;

// ---- shared copy -----------------------------------------------------------

const researchItems = (seo) => [
  {
    href: articlePath(seo, "byoaShadowAi"),
    title: seo.routes.byoaShadowAi.title,
    image: "/byoa-shadow-ai-blog-thumbnail.webp",
    thumbAlt: "Cover image for the shadow AI article: the line It's already inside, 150,000 agents by 2028, above a small device on a dark table",
    meta: "Cybersecurity &middot; 17 sources cited",
    problem: "Shadow AI coverage often centers on employees adopting new tools; the harder case is agents that arrive inside platforms already approved.",
    approach: "Wrote a technical threat brief on inherited OAuth scope nobody reviewed, grounded in CVE-2025-32711, three named incidents with their limits stated, dated EU AI Act obligations and a governance framework.",
    demonstrates: "Researching and explaining a technical security issue with primary-source verification and a usable governance framework.",
  },
  {
    href: articlePath(seo, "visaAgenticCommerceDisputes"),
    title: seo.routes.visaAgenticCommerceDisputes.title,
    meta: "Fintech &amp; AI &middot; Corrected December 2026",
    problem: "When an AI agent buys the wrong thing, who pays? Visa's public rules answer part of it; card disputes and credit-card law treat the rest differently.",
    approach: "Wrote a breakdown of who bears the loss, checked against Visa's public rulebook and U.S. regulations, with a dated correction note.",
    demonstrates: "Tracing a regulatory and payments question to primary-source rule text and explaining the liability outcome clearly.",
  },
  {
    href: articlePath(seo, "aiPersonalFinance2026"),
    title: seo.routes.aiPersonalFinance2026.title,
    meta: "AI Fintech &middot; Dated survey data",
    problem: "AI personal-finance content was crowded with surface-level listicles with little sourced data.",
    approach: "Built a long-form authority piece anchored in dated survey data, mapped six structural trends, and added a risk framework most coverage skips.",
    demonstrates: "Turning scattered data points into a structured, evidence-backed trend and risk analysis.",
  },
  {
    href: articlePath(seo, "humanCreativityVsAi"),
    title: seo.routes.humanCreativityVsAi.title,
    meta: "Thesis &middot; Semrush: #1 pages 80.5% likely human-written",
    problem: "Audiences were tuning out AI-generated content, but the niche had no anchor article explaining why.",
    approach: "Built an original thesis on why human creators are earning an authenticity premium in 2026, tested against Semrush and Ahrefs ranking data and audience-engagement research.",
    demonstrates: "Why verified, human-edited work is the moat when AI-generated pages flood search.",
  },
];

const serviceBlocks = [
  { id: "search", title: "On-page SEO, GEO and AEO", lede: "For the articles we write and the ones you already have. We make each article rankable in Google (SEO), quotable by generative AI engines (GEO) and answer-ready for snippets and assistants (AEO).", get: ["Search-intent mapping and heading architecture", "Answer-first blocks, FAQ and definition structure for answer engines", "Schema.org JSON-LD that mirrors the visible article", "Primary sources, dates and author signals that make an article citable", "Citation checks across ChatGPT, Perplexity, Gemini and Claude, with prompts and dates recorded"], note: "You receive an edited file or a change list, a Schema draft and a citation-test record, with 2 revision rounds within 14 days. We work one article at a time and do not do full-site audits or technical SEO programmes." },
  { id: "articles", title: "Research-led articles", lede: "Long-form fintech, payments and AI-security articles, researched to primary sources and edited by a person, delivered ready to publish with the on-page SEO, GEO and AEO already built in.", get: ["Primary-source research and a source ledger for every claim", "An original angle that adds information other articles lack", "Written and edited by a person, with AI used only for research support", "Delivered as a Google Doc, or as a coded HTML/CSS page with Schema", "Terms, scope and revisions agreed in writing before work starts"], note: "You receive a Google Doc or coded page with its source ledger, with 2 revision rounds within 14 days. Available as a single article or a monthly series. Already have writers? Send us their draft for a Claim Audit." },
  { id: "strategy", title: "Content strategy", lede: "Which articles to publish, in what order, and why. Built around what your buyers search and what AI engines already cite.", get: ["A topic map tied to search intent in your niche", "A gap review of what already ranks and what AI engines already quote", "A content calendar built around claims you can back with evidence", "Briefs that any writer can follow, ours or yours"], note: "You receive a topic map, gap review, calendar and briefs as a Google Doc or Sheet, with 2 revision rounds within 14 days. Available on its own or as the first step of a monthly series." },
  { id: "article-check", title: "Article Check", lede: "Free, and the easiest way to start. Send one article and see the work before you commit to anything.", get: ["The 10 riskiest claims in one published article, checked against primary sources", "A small test of whether ChatGPT, Perplexity, Gemini and Claude cite it, including whether their crawlers can read the page, with prompts and dates recorded", "A check that your Schema matches the visible article", "A one-page scorecard within 5 working days, yours to keep"], note: "We take 2 a month, because each one is done by hand. One published article per request." },
    { id: "agency", title: "Works with your SEO agency", lede: "Already have an SEO agency or an in-house SEO team? We work inside their process, never around it. They keep your site strategy, technical SEO, links, publishing and reporting. We take the article.", get: ["A one-page lane sheet that sets out who owns what, shared with your SEO team at the start", "A site-readiness checklist for your SEO team: crawler access, server-rendered HTML, template Schema, canonicals and author pages", "Articles delivered in your agency's format, with draft access only. We never publish to your site", "Anything we find about your wider site goes to your SEO team first. We do not offer or pitch site-wide SEO", "A first article as a pilot, so everyone sees the workflow before any commitment", "A claim check for drafts your team already wrote: a source ledger and fix list within 3 working days, priced as a Claim Audit"], note: "You pay us directly. If your SEO team is slow to reply, your article does not wait: we give you the checklist to forward. We measure whether an article is cited, not how much traffic AI search sends, so attribution stays with your SEO team's reporting." },
];

const faqs = [
  ["What is a source ledger?", "A list of every statistic, date and quote in an article, with its primary source, the date of that source and what it does and does not prove. It ships with the article, so anyone can check it."],
  ["Do you do full-site SEO audits?", "No. We work at article level: the article, its structure, its Schema and whether it gets cited. If you need a full-site technical audit, we will say so, and we will work alongside the SEO team or agency you already have, or point you to a specialist if you have none."],
  ["We already have an SEO agency. Can you work with them?", "Yes, and it is how we prefer to work. Your agency keeps strategy, technical SEO, links, publishing and reporting. We take the article: research, claim verification, structure, on-page SEO, a Schema draft and citation tests. A one-page lane sheet sets out who owns what, and we only ever need draft access."],
  ["Will you try to replace our agency or sell us site-wide SEO?", "No. We do not offer site-wide or technical SEO. If we find an issue elsewhere on your site, it goes to your SEO team first, and that work stays with them."],
  ["Do you guarantee rankings or AI citations?", "No. We test four things and report what we see: every claim is checked against its source, the article structure is correct, the Schema matches the visible page, and a fixed set of prompts is asked across ChatGPT, Perplexity, Gemini and Claude. AI answers vary between runs, so each prompt is repeated several times and we report how many runs cited the article, misses included. We record whether the article's URL was cited, the brand was mentioned or the brand was recommended. We measure whether an article is cited, not how much traffic AI search sends."],
  ["Do you use AI to write the articles?", "We use AI tools for research support and workflow efficiency. The argument, structure and final wording are written and edited by a person, and every claim is checked against its source before it goes in."],
  ["What do you need from us to start?", "A topic or an existing article, who it is for, and anything proprietary you want us to cite. For an Article Check, one URL is enough."],
  ["How is pricing set?", "Starting prices are listed on this page under Levels and starting prices. Your written scope fixes the final price before any work starts."],
  ["Is there a long contract?", "No. Monthly plans run month to month, with 14 days' written notice to stop. Terms are agreed in writing before any work starts."],
  ["Who owns the finished articles?", "You do. Ownership of the deliverables transfers to you once the final payment has cleared."],
];

// ---- pages -----------------------------------------------------------------

export function homeBodyHtml(seo) {
  const r = researchItems(seo);
  return wrap(`
  <section id="home">
    <img src="/profile.webp" alt="Portrait of Ashutosh Mahapatra" width="288" height="288" fetchpriority="high">
    <p>Research-led articles for payments, fintech and AI-security teams</p>
    <h1>Claim-checked articles on AI agents, payments and security.</h1>
    <p>Every number, rule and date traced to its source, so your experts can check our work. Built for on-page SEO, GEO and AEO from the first draft.</p>
    <p><strong>One ledger row.</strong> Visa Core Rules section 4.1.23.10, checked 26 Dec 2026</p>
    <p>The cardholder is responsible for an agentic payment provider's actions as if the cardholder had started the transaction.</p>
    <p>Does not prove: how an issuer or a court treats a particular dispute. <a href="/blog/visa-agentic-commerce-disputes#ledger">Full ledger</a></p>
    <p><a href="/contact">Get a free Article Check</a> <a href="#ledger">See the evidence</a></p>
    <p>Send one published article. We check its 10 riskiest claims and its Schema, and run a small citation test. Free, 2 a month.</p>
    <p>Ashutosh Mahapatra, Founder, Content Strategy &amp; Lead Writer</p>
    <p><a href="${LINKEDIN}">LinkedIn</a> <a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <a href="${r[0].href}"><img src="${r[0].image}" alt="${r[0].thumbAlt}" width="800" height="450"><small>Latest research</small><span>${r[0].title}</span><p>${r[0].approach}</p></a>
  </section>

  <section id="build">
    <h2>What we do, at article level</h2>
    <p>Three things, done well. We do not do full-site audits or volume content, and if you already have an SEO agency, <a href="/services#agency">we work with them</a>.</p>
    <article><h3>On-page SEO, GEO &amp; AEO</h3><p>Search, generative-engine and answer-engine optimisation built into each article, not bolted on: intent-matched headings, answer-first blocks, Schema that mirrors the page, and refreshes for older articles that deserve to rank or be cited.</p><p><a href="/services#search">See how it works</a></p></article>
    <article><h3>Research-led articles</h3><p>Long-form articles researched to primary sources and written to a publishable standard, each with its on-page SEO, GEO and AEO already in place. Our focus is AI agents that touch money and data: agent payments and disputes, access and security.</p><p><a href="/services#articles">See what is included</a></p></article>
    <article><h3>Content strategy</h3><p>Topic and angle strategy for your niche, a content calendar, and a brief for every article, so each one earns its place.</p><p><a href="/services#strategy">See what you get</a></p></article>
  </section>

  <section id="ledger">
    <h2>Every client article ships with its source ledger.</h2>
    <p>The ledger lists each statistic in the article, its primary source, its date and what that source does and does not prove. Your readers, and your compliance team, can check it without trusting us.</p>
    <blockquote>CVE-2025-32711, better known as EchoLeak per the Aim Security researchers who found it, carries a CVSS score of 9.3, and Aim Security describes it as the first known zero-click attack on a major AI application. Source: <a href="https://nvd.nist.gov/vuln/detail/CVE-2025-32711">NIST National Vulnerability Database</a>.</blockquote>
    <p><a href="/blog/visa-agentic-commerce-disputes#ledger">Open a full ledger, with source grades</a></p>
    <h3>Normally, an article passes through four people</h3>
    <ol>
      <li>A writer delivers an article</li>
      <li>An SEO manager maps the meta tags and Schema markup</li>
      <li>A web developer formats the headings, codes the tables and builds the interactive elements</li>
      <li>A QA tester checks it on mobile</li>
    </ol>
    <h3>With us, one handoff</h3>
    <p>A finished article, with Schema built in and the ledger behind it, as a Google Doc or a fully coded page. Researched, written and checked by one team, so nothing is lost between roles. If you already have an SEO team or agency, the handoff goes to them, in their format.

  <section id="research">
    <h2>Research we published first</h2>
    <p>Independent research samples, not client work. Each is written the way we would deliver it for a client, with its sources in view.</p>
${r.slice(0, 2).map((i) => `    <article><h3><a href="${i.href}">${i.title}</a></h3><p>${i.meta}</p><p>${i.problem}</p></article>`).join("\n")}
    <p><a href="/research">See all research</a> <a href="/research#audit">How we audited our own site</a></p>
  </section>

  <section id="fit">
    <h2>Who this is for</h2>
    <p>We would rather be the right fit for a few teams than a loose fit for many.</p>
    <h3>Built for</h3>
    ${list(["Fintech, payments and AI-security teams", "B2B SaaS companies selling into those markets", "Teams where a wrong number in an article is a liability", "A content or marketing lead who needs articles an expert, or a compliance team, will read closely", "Teams that already work with an SEO agency or an in-house SEO team, and want a specialist for the article itself"])}
    <h3>Not for</h3>
    ${list(["Full-site SEO audits or technical SEO programmes. We work at article level, alongside whoever runs your site", "Volume content or bulk listicles", "Guaranteed rankings or guaranteed AI citations. We test and report, and never promise", "Articles written without sources"])}
    <h3>One article</h3><p>A single finished article and its ledger. The simplest way to see the whole workflow.</p>
    <h3>A series</h3><p>Four or more connected articles built around one topic, so they support each other.</p>
    <h3>A programme</h3><p>New articles every month plus quarterly re-verification of the ones already live.</p>
    <p><a href="/services#levels">Starting prices are published</a>, and your written scope fixes the final price before work starts. Monthly plans run month to month, with 14 days&rsquo; notice. We are taking on a small number of founding clients, with terms agreed in writing before any work starts.</p>
  </section>
${close}`);
}

export function servicesBodyHtml() {
  return wrap(`
  <h1>On-page SEO, GEO and AEO, built into research-led articles.</h1>
  <p>Three services and one free way to start, all at article level. Our focus is AI agents that touch money and data: payments, disputes, access and security.</p>
${serviceBlocks.map((b) => `  <section id="${b.id}">\n    <h2>${b.title}</h2>\n    <p>${b.lede}</p>\n    <h3>What you get</h3>\n    ${list(b.get)}\n    <p>${b.note}</p>\n  </section>`).join("\n")}
  <section id="levels">
    <h2>Levels and starting prices</h2>
    <p>${offer.intro}</p>
${offer.levels.map((l) => `    <h3>${l.name}</h3><p><strong>${l.price}</strong> · ${l.time}</p><p>${l.get}</p>`).join("\n")}
    <p>${offer.terms}</p>
    <h3>${offer.depthTitle}</h3>
    ${list(offer.depth)}
    <p><a href="/proof">See a sample project, from brief to measurement plan</a>.</p>
  </section>
  <section id="buyers">
    <h2>Who hires us, and when</h2>
    <p>${offer.value}</p>
${offer.buyers.map((b) => `    <h3>${b.who}</h3><p><strong>When:</strong> ${b.when}</p><p>${b.start}</p>`).join("\n")}
    <h3>${offer.stepsTitle}</h3>
    ${list(offer.steps)}
  </section>
  <section>
    <h2>The techniques behind the work</h2>
    <article><h3>On-page SEO</h3>${list(["Search-intent and SERP analysis for the article", "Title, H1 and heading architecture", "Internal links and canonical set for the article", "Fast, accessible HTML/CSS when you want a coded page", "Refreshes of articles that already rank"])}</article>
    <article><h3>GEO: generative engine optimization</h3>${list(["Primary-source research with dates, sample sizes and stated limits", "An original angle that adds information other pages lack", "Author and entity signals: byline, author page, Person schema", "Crawlable raw HTML for AI search bots", "Citation checks across ChatGPT, Perplexity, Gemini and Claude"])}</article>
    <article><h3>AEO: answer engine optimization</h3>${list(["Answer-first blocks under every question heading", "FAQ and definition structure for snippets and People Also Ask", "Schema.org JSON-LD that mirrors the visible page", "Tables and step lists in extractable formats"])}</article>
  </section>
  <section>
    <h2>Questions, answered</h2>
${faqs.map(([q, a]) => `    <h3>${q}</h3><p>${a}</p>`).join("\n")}
  </section>
${close}`);
}

export function methodBodyHtml() {
  return wrap(`
  <h1>How a source-verified article gets made.</h1>
  <p>Research comes first and writing second. Every client article ships with a ledger, so the evidence travels with the work.</p>
  <section>
    <h2>Five steps, from brief to handoff</h2>
    <ol>
      <li><h3>Brief &amp; Audience</h3><p>Understand the business, reader, search intent and desired outcome</p></li>
      <li><h3>Research &amp; Verification</h3><p>Gather primary sources and verify important claims before drafting</p></li>
      <li><h3>SEO, GEO &amp; AEO Architecture</h3><p>Build the article around search intent, information hierarchy and the strongest original angle</p></li>
      <li><h3>Writing &amp; Refinement</h3><p>Write, edit, tighten and test the argument for clarity and flow</p></li>
      <li><h3>Delivery &amp; Handoff</h3><p>Deliver the finished article, source list, SEO structure and useful implementation notes</p></li>
    </ol>
  </section>
  <section>
    <h2>The source ledger standard</h2>
    <p>Each entry in the ledger carries six fields, so an editor can check any claim in under a minute.</p>
    ${list(["The claim, exactly as it appears in the article", "The primary source, with a link", "The date of that source", "What the source proves", "What it does not prove, stated as a limit", "The date we last verified it"])}
  </section>
  <section>
    <h2>Grades, labels and challenges</h2>
    <p>A ledger is only useful if you can see how strong each source is and where the source ends and our view begins.</p>
    <h3>Source grades</h3>
    ${list(['A: the text of a law, regulation or network rule', 'B: a statement from the company or body involved', 'C: independent reporting or analysis', 'D: vendor or marketing material. No major claim rests on a D source alone'])}
    <h3>Claim labels</h3>
    ${list(['Rule text: what a rulebook or regulation says', 'Reported: what a named source says happened', 'Our reading: our interpretation, which you can dispute', 'Illustration: invented to explain a point, not a real event'])}
    <p><strong>Challenge a claim.</strong> Send us the sentence and your source. If you are right, we correct it, log the change and credit you if you want to be named. <a href="mailto:${EMAIL}?subject=Challenge%20a%20claim">Send a challenge</a>.</p>
    <p><a href="/blog/visa-agentic-commerce-disputes#ledger">See a working ledger in the Visa article</a>.</p>
  </section>
  <section>
    <h2>What we test instead of promising</h2>
    <p>We never guarantee rankings or citations. We test four things and report what we see.</p>
    <h3>Claims</h3><p>Every statistic, date and quote is checked against its source before it goes in.</p>
    <h3>Structure</h3><p>Schema.org JSON-LD mirrors what is visible in the article, nothing more and nothing less.</p>
    <h3>Citations</h3><p>A fixed set of prompts is asked across ChatGPT, Perplexity, Gemini and Claude, with the engine, prompt and date recorded. AI answers vary between runs, so each prompt is repeated several times and we report how many runs cited the article, misses included. We record whether the article's URL was cited, the brand was mentioned or the brand was recommended. We measure whether an article is cited, not how much traffic AI search sends.</p>
    <h3>Crawlability</h3><p>The raw HTML contains the content, because most AI crawlers do not run JavaScript.</p>
    <p>We use AI tools for research support and workflow efficiency. The argument, structure and final decisions stay with a person.</p>
  </section>
${close}`);
}

export function workBodyHtml(seo) {
  const r = researchItems(seo);
  return wrap(`
  <h1>Four articles, written the way we would write yours.</h1>
  <p>Self-directed writing samples in fintech and AI security. None was commissioned: each was written without a client brief, built with on-page SEO, GEO and AEO, and sourced to primary documents, so you can judge the work before you brief us.</p>
  <section id="portfolio">
    <h2>Selected work</h2>
    <p>Each sample shows the problem it took on, how it was researched, and what it demonstrates. Open the article to read it in full.</p>
${r.map((i) => `    <article><h3><a href="${i.href}">${i.title}</a></h3><p>${i.meta}</p><p><b>Problem: </b>${i.problem}</p><p><b>Approach: </b>${i.approach}</p><p><b>Demonstrates: </b>${i.demonstrates}</p></article>`).join("\n")}
  </section>
  <section>
    <h2>See the research behind the work.</h2>
    <p>The Research page lists every article we have published, and shows how we audited our own site for AI-crawler visibility.</p>
    <p><a href="/research">See the research</a> <a href="/author/ashutosh-mahapatra">Read the author page</a> <a href="/proof">See a full sample project</a></p>
  </section>
${close}`);
}

export function researchBodyHtml(seo) {
  const r = researchItems(seo);
  return wrap(`
  <h1>Independent articles, researched like client work.</h1>
  <p>Fintech and AI-security articles written without a client brief. Each one is sourced to primary documents, built with on-page SEO, GEO and AEO, and written as we would deliver it for you.</p>
  <section id="portfolio">
    <h2>Featured research</h2>
${r.map((i) => `    <article><h3><a href="${i.href}">${i.title}</a></h3><p>${i.meta}</p><p><b>Problem: </b>${i.problem}</p><p><b>Approach: </b>${i.approach}</p><p><b>Demonstrates: </b>${i.demonstrates}</p></article>`).join("\n")}
  </section>
  <section id="audit">
    <h2>An article that AI crawlers cannot read cannot be cited.</h2>
    <p>Our site is built with React. When we fetched it the way most AI crawlers do, with a plain request that does not run JavaScript, it came back as an empty shell: no headline and no article text.</p>
    <p>Google still indexed it, because Googlebot renders JavaScript. Most AI crawlers do not. So the articles were in Google's index, and the engines that answer questions could not see them.</p>
    <p><strong>The fix.</strong> Every page now ships as real HTML, generated at build time, and the build fails if any page comes out empty. Each article also has one canonical address, and the sitemap carries last-modified dates.</p>
    <p>We have not yet measured the effect on AI citations. When we have, we will publish the result here, including if it is zero.</p>
    <p>Check it yourself: <code>curl -s https://ashutoshwrites.online/ | grep -c "&lt;h1&gt;Claim-checked articles"</code>. This is the same check we run on your article in a free Article Check.</p>
    <p><a href="/contact">Get a free Article Check</a></p>
  </section>
  <section>
    <h2>All articles</h2>
    <ul>
${ARTICLE_KEYS.map((key) => `      <li><a href="${articlePath(seo, key)}">${seo.routes[key].title}</a></li>`).join("\n")}
    </ul>
  </section>
${close}`);
}

export function aboutBodyHtml() {
  return wrap(`
  <h1>The team behind the articles.</h1>
  <p>Ashutosh Mahapatra leads a three-person writing and engineering team in Bhubaneswar, India. Read his <a href="/author/ashutosh-mahapatra">author page</a> for the full article archive.</p>
  <section>
    <h2>Research first. Writing second.</h2>
    <p>I am Ashutosh, founder of Ashutosh Writes, a three-person writing and engineering team in Bhubaneswar, India. We write source-verified articles for fintech and AI-security teams.</p>
    <p>I specialize in long-form articles built on understanding the subject, finding reliable evidence, identifying what existing coverage misses, and turning that research into something people can actually understand.</p>
    <p>I use AI where it improves research and workflow efficiency, but the argument, judgment, structure and final decisions remain mine.</p>
    ${list(["Articles built around search intent and the questions AI engines answer", "Answer-first headings, extractable facts and Schema that mirrors the page", "Original research, primary sources, and stated limits on every claim", "Judgment and final decisions made by a human editor"])}
  </section>
  <section>
    <h2>Our Team</h2>
    <p>Research and writing direction from the founder. Front-end engineering and technical SEO from the specialists who build every page.</p>
    <article><h3>Ashutosh Mahapatra</h3><p>Founder. Content Strategy &amp; Lead Writer.</p><p>Writer and overall architect of every engagement. Leads the research, strategy and writing direction, and owns the final edit.</p></article>
    <article><h3>Amlan Udaya Sarangi</h3><p>Lead Front-End Developer. Custom HTML/CSS, UI/UX Design &amp; Responsive Web Engineering.</p></article>
    <article><h3>Soubhagya Ranjan Rout</h3><p>Technical SEO Specialist. Schema.org JSON-LD, Structured Data Architecture &amp; On-Page SEO.</p></article>
  </section>
${close}`);
}

export function proofBodyHtml() {
  return wrap(`${dataFile("proof-body.html")}\n${close}`);
}

export function contactBodyHtml() {
  return wrap(`
  <h1>Send us one article.</h1>
  <p>We check the 10 riskiest claims in it and run a small citation test. Two free checks a month, each done by hand.</p>
  <h2>What you get</h2>
  ${list(["The 10 riskiest claims in one published article, checked against primary sources", "A small citation test across AI engines, including whether their crawlers can read the page, with prompts and dates recorded", "A check that your Schema matches the visible article", "A one-page scorecard within 5 working days, yours to keep"])}
  <h2>What happens next</h2>
  ${list(["Same day: an automatic confirmation", "Within 2 working days: we confirm the scope", "Working day 5: you get the scorecard, with an optional 20-minute call", "Day 7: we quote one next step", "Day 14: one follow-up, then we stop"])}
  <h2>Prefer email?</h2>
  <p>Send the link to your article to <a href="mailto:${EMAIL}">${EMAIL}</a> and we will take it from there. You can also find us on <a href="${LINKEDIN}">LinkedIn</a>.</p>`);
}

export function authorBodyHtml(seo) {
  const items = ARTICLE_KEYS.map((key) => `<a href="${articlePath(seo, key)}">${seo.routes[key].title}</a>`);
  return wrap(`
  <h1>Ashutosh Mahapatra</h1>
  <p>Writer covering AI, fintech and cybersecurity, with on-page SEO, GEO and AEO built into every article</p>
  <p>I write long-form, research-backed articles about technology and money for readers who are tired of recycled takes. My work starts with primary sources (filings, CVEs, vendor documentation, published research) and ends with an argument a specialist can read without wincing.</p>
  <p>I use AI where it helps with research and workflow, but the argument, structure and final wording are mine.</p>
  <p>I work with founders, marketing leads, and content teams who need writing that holds up in front of an expert audience.</p>
  <p><a href="${LINKEDIN}">LinkedIn</a> <a href="mailto:${EMAIL}">Email</a></p>
  <section>
    <h2>What I cover</h2>
    <article><h3>Artificial intelligence</h3><p>How AI systems change work, money and trust, beyond the launch cycle.</p></article>
    <article><h3>Cybersecurity</h3><p>Threat models teams live with: identity, OAuth scope, agent permissions, and shadow adoption.</p></article>
    <article><h3>Business &amp; fintech</h3><p>Personal finance, B2B SaaS economics, and the incentives behind product decisions.</p></article>
  </section>
  <section>
    <h2>Articles by Ashutosh Mahapatra</h2>
    ${list(items)}
  </section>`);
}

export function legalBodyHtml(page) {
  return wrap(`
  <h1>${page.title}</h1>
  <p>${page.intro}</p>
  <p>Last updated: ${page.updated}</p>
  ${page.bodyHtml}
  <p>Questions about this page? <a href="mailto:${EMAIL}">${EMAIL}</a></p>`);
}