import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import CloseSection from "@/components/CloseSection";
// The page text lives in one file. scripts/page-bodies.mjs reads the same file for the pre-rendered HTML.
import body from "@/data/proof-body.html?raw";

const Proof = () => (
  <>
    <PageMeta route="proof" crumb="Sample project" />
    <Navbar />
    <main id="main" tabIndex={-1} className="rd-page focus:outline-none">
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <CloseSection />
    </main>
    <Footer />
  </>
);

export default Proof;
