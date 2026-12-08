import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import CompanyRow from '../components/CompanyRow.jsx';
import ContactSplit from '../components/ContactSplit.jsx';
import Footer from '../components/Footer.jsx';
import { pages } from '../data/site.js';

const page = pages.group;

export default function Group() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <div className="companies">
        {page.companies.map((c) => (
          <CompanyRow key={c.name} {...c} />
        ))}
      </div>
      <ContactSplit />
      <Footer />
    </>
  );
}
