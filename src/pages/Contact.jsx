import { SlLocationPin, SlEarphonesAlt, SlEnvolope } from 'react-icons/sl';
import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { pages, contact } from '../data/site.js';

const page = pages.contact;

const fields = [
  { name: 'firstName', placeholder: 'First Name *', label: 'First Name', required: true },
  { name: 'lastName', placeholder: 'Last Name *', label: 'Last Name', required: true },
  { name: 'email', placeholder: 'Email *', label: 'Email', type: 'email', required: true },
  { name: 'phone', placeholder: 'Your Phone *', label: 'Phone', type: 'tel', required: true },
  { name: 'message', placeholder: 'Your message *', label: 'Message', type: 'textarea', required: true },
];

function InfoBox({ icon, title, children }) {
  return (
    <section className="info-box">
      <span className="info-box-icon">{icon}</span>
      <div className="info-box-body">
        <h3 className="info-box-title">{title}</h3>
        {children}
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <>
      <Seo title={page.title} />
      <Hero {...page.hero} />
      <section className="contact-page">
        <div className="container container-no-padding">
          <div className="contact-page-row">
            <div className="contact-page-form">
              <h2 className="contact-page-heading">{contact.subheading}</h2>
              <p className="contact-page-intro">{contact.shortIntro}</p>
              <ContactForm
                className="page-form"
                fields={fields}
                submitLabel="Send Message"
                buttonClass="btn btn-dark btn-sm btn-square"
                successText="You've successfully sent the message!"
                errorText="There was an error sending your message."
              />
            </div>
            <div className="contact-page-info">
              {contact.offices.map((o) => (
                <InfoBox key={o.title} icon={<SlLocationPin />} title={o.title}>
                  <p>
                    {o.lines.map((l, i) => (
                      <span key={i}>
                        {i > 0 && <br />}
                        {l}
                      </span>
                    ))}
                  </p>
                </InfoBox>
              ))}
              <InfoBox icon={<SlEarphonesAlt />} title="CONTACT INFO">
                {contact.phones.map((p) => (
                  <p key={p.number}>
                    <a href={`tel:${p.number.replace(/[^+\d]/g, '').replace('+440', '+44')}`}>{p.number}</a> ({p.label})
                  </p>
                ))}
              </InfoBox>
              <InfoBox icon={<SlEnvolope />} title="EMAIL ADDRESS">
                <p>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </InfoBox>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
