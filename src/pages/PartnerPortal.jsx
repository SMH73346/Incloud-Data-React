import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import ContactSplit from '../components/ContactSplit.jsx';
import Footer from '../components/Footer.jsx';
import { pages } from '../data/site.js';

const page = pages.partnerPortal;

export default function PartnerPortal() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <section className="fg-section coming-soon">
        <div className="container">
          <h2 className="text-center">{page.message}</h2>
        </div>
      </section>
      <ContactSplit />
      <Footer />
    </>
  );
}
