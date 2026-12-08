import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import IconBox from '../components/IconBox.jsx';
import ContactSplit from '../components/ContactSplit.jsx';
import Footer from '../components/Footer.jsx';
import { pages } from '../data/site.js';

const page = pages.home;

export default function Home() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <SectionHeading {...page.heading} />
      <section className="fg-section features">
        <div className="container">
          <div className="row">
            {page.features.map((f) => (
              <div key={f.title} className="col-12 col-sm-6 col-md-3">
                <IconBox image={f.image} alt={f.alt} title={f.title}>
                  <p>{f.text}</p>
                </IconBox>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactSplit />
      <Footer />
    </>
  );
}
