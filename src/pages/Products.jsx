import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import IconBox from '../components/IconBox.jsx';
import Button from '../components/Button.jsx';
import ContactSplit from '../components/ContactSplit.jsx';
import Footer from '../components/Footer.jsx';
import { pages } from '../data/site.js';

const page = pages.products;
const rows = [];
for (let i = 0; i < page.items.length; i += 3) rows.push(page.items.slice(i, i + 3));

export default function Products() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <div className="container">
        <SectionHeading {...page.heading} />
      </div>
      {rows.map((row, r) => (
        <section key={r} className="fg-section product-row">
          <div className="container">
            <div className="row">
              {row.map((p) => (
                <div key={p.title} className="col-12 col-md-4 product-col">
                  <IconBox image={p.image} alt={p.alt} title={p.title}>
                    <p>{p.text}</p>
                  </IconBox>
                  <div className="text-center">
                    <Button
                      href={p.href || undefined}
                      external={p.external || (p.href ? true : undefined)}
                      variant="solid"
                      size="md"
                    >
                      View More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <ContactSplit />
      <Footer />
    </>
  );
}
