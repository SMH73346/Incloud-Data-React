import Seo from '../components/Seo.jsx';
import PartnerSlider from '../components/PartnerSlider.jsx';
import { pages } from '../data/site.js';

const page = pages.partners;

export default function OurPartners() {
  return (
    <>
      <Seo title={page.title} />
      <h1 className="sr-only">Our Partners</h1>
      <PartnerSlider slides={page.slides} />
    </>
  );
}
