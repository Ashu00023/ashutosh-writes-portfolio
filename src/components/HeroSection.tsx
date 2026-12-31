import { useEffect, useState } from "react";
import { Linkedin, Mail } from "lucide-react";
import { workItems } from "@/data/work";
import { EMAIL, LINKEDIN } from "@/data/site";

const anchor = workItems[0];

const HeroSection = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section id="home" className={`rd-hero${ready ? " rd-ld" : ""}`}>
      <div className="rd-wrap">
        <p className="rd-mut" data-h style={{ "--d": 0, fontSize: 14 } as React.CSSProperties}>
          Research-led articles for payments, fintech and AI-security teams
        </p>
        <h1 className="st-h1">
          <span className="rd-ln"><span>Claim-checked articles on AI agents,</span></span>
          <span className="rd-ln"><span>payments and security.</span></span>
        </h1>

        <div className="rd-hg">
          <div>
            <p className="rd-lede" data-h style={{ "--d": 1 } as React.CSSProperties}>
              Every number, rule and date traced to its source, so your experts can check our work. Built for on-page SEO, GEO and AEO from the first draft.
            </p>
            <div data-h style={{ "--d": 2, border: "1px solid var(--line)", borderRadius: 18, padding: "14px 18px", marginTop: 24, maxWidth: "34em" } as React.CSSProperties}>
              <p className="st-small" style={{ margin: 0 }}><strong>One ledger row.</strong> Visa Core Rules section 4.1.23.10, checked 26 Dec 2026</p>
              <p style={{ margin: "6px 0", fontSize: 14.5 }}>The cardholder is responsible for an agentic payment provider's actions as if the cardholder had started the transaction.</p>
              <p className="st-small" style={{ margin: 0 }}>Does not prove: how an issuer or a court treats a particular dispute. <a href="/blog/visa-agentic-commerce-disputes#ledger" data-aw-cta="ledger-hero" className="underline underline-offset-4">Full ledger</a></p>
            </div>
            <div className="rd-btns" data-h style={{ "--d": 2 } as React.CSSProperties}>
              <a className="rd-b1" href="/contact" data-aw-cta="hero-check">Get a free Article Check</a>
              <a className="rd-b2" href="#ledger" data-aw-cta="hero-evidence">See the evidence</a>
            </div>
            <p className="st-small" data-h style={{ "--d": 3, marginTop: -24, marginBottom: 36, maxWidth: "34em" } as React.CSSProperties}>
              Send one published article. We check its 10 riskiest claims and its Schema, and run a small citation test. Free, 2 a month.
            </p>
            <a
              className="rd-anc"
              href={anchor.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-h
              style={{ "--d": 4 } as React.CSSProperties}
            >
              <img
                src={anchor.image}
                alt={anchor.thumbAlt}
                width={800}
                height={450}
                fetchPriority="high"
                decoding="async"
              />
              <div>
                <small>Latest research</small>
                <div className="rd-at">{anchor.title}</div>
                <p>{anchor.approach}</p>
              </div>
            </a>
          </div>

          <div>
            <div className="rd-arch">
              <img src="/profile.webp" alt="Portrait of Ashutosh Mahapatra" width={576} height={576} loading="eager" decoding="async" />
            </div>
            <p className="rd-cap" data-h style={{ "--d": 5 } as React.CSSProperties}>
              Ashutosh Mahapatra, Founder, Content Strategy &amp; Lead Writer
            </p>
            <div className="st-soc" data-h style={{ "--d": 6 } as React.CSSProperties}>
              <a className="st-ic" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="Ashutosh Mahapatra on LinkedIn">
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a className="st-mail" href={`mailto:${EMAIL}`}>
                <Mail size={16} aria-hidden="true" />
                {EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
