import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import IconBox from '../components/IconBox.jsx';
import ContactSplit from '../components/ContactSplit.jsx';
import Footer from '../components/Footer.jsx';
import { pages } from '../data/site.js';

const page = pages.services;

export default function Services() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <div className="container">
        <SectionHeading {...page.heading} />
      </div>
      <section className="fg-section services-grid">
        <div className="container">
          <div className="row">
            {page.items.map((s) => (
              <div key={s.title} className="col-12 col-md-4">
                <IconBox image={s.image} alt={s.alt} title={s.title}>
                  <p>
                    {s.paragraphs.map((p, i) => (
                      <span key={i}>
                        {i > 0 && (
                          <>
                            <br />
                            <br />
                          </>
                        )}
                        {p}
                      </span>
                    ))}
                  </p>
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
