import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Group from './pages/Group.jsx';
import Services from './pages/Services.jsx';
import Products from './pages/Products.jsx';
import Contact from './pages/Contact.jsx';
import OurPartners from './pages/OurPartners.jsx';
import PartnerPortal from './pages/PartnerPortal.jsx';
import NotFound from './pages/NotFound.jsx';

// URL paths are identical to the WordPress site (including trailing slashes).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="group" element={<Group />} />
        <Route path="services" element={<Services />} />
        <Route path="products" element={<Products />} />
        <Route path="contact-us-2" element={<Contact />} />
        <Route path="our-partners" element={<OurPartners />} />
        <Route path="partner-portal" element={<PartnerPortal />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
