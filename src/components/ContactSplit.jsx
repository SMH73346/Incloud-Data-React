import { SlMap, SlPrinter, SlEnvolope } from 'react-icons/sl';
import Background from './Background.jsx';
import ContactForm from './ContactForm.jsx';
import { contact } from '../data/site.js';

const fields = [
  { name: 'name', placeholder: 'Name', label: 'Name', required: true },
  { name: 'email', placeholder: 'Email', label: 'Email', type: 'email', required: true },
  { name: 'message', placeholder: 'Your message', label: 'Message', type: 'textarea', required: true },
];

/** Two-column "What you are interested in?" form + "Contact Us" details block. */
export default function ContactSplit() {
  return (
    <section className="contact-split">
      <div className="contact-split-col contact-split-form">
        <Background color="#000000" image="heroContact" position="center center" />
        <div className="contact-split-inner">
          <h2 className="heading-v4-title">What you are interested in?</h2>
          <ContactForm
            className="split-form"
            fields={fields}
            submitLabel="Submit Now"
            buttonClass="btn btn-outline-light btn-md btn-rounded"
            successText="You've successfully sent your message"
            errorText="There was an error sending your message"
          />
        </div>
      </div>

      <div className="contact-split-col contact-split-info">
        <div className="contact-split-inner">
          <h2 className="heading-v4-title heading-v4-title-sm">{contact.heading}</h2>
          <div className="heading-v4-subtitle">{contact.subheading}</div>
          <p className="heading-v4-text">{contact.intro}</p>
          <ul className="contact-list">
            {contact.offices.map((o) => (
              <li key={o.title}>
                <SlMap className="contact-list-icon" aria-hidden="true" />
                <p>{o.oneLine}</p>
              </li>
            ))}
            <li>
              <SlPrinter className="contact-list-icon" aria-hidden="true" />
              <p>
                {contact.phones.map((p, i) => (
                  <span key={p.number}>
                    <a href={`tel:${p.number.replace(/[^+\d]/g, '').replace('+440', '+44')}`}>{p.number}</a> ({p.label},{' '}
                    {p.country}){i < contact.phones.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            </li>
            <li>
              <SlEnvolope className="contact-list-icon" aria-hidden="true" />
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
