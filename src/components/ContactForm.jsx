import { useState } from 'react';
import { FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { sendMessage } from '../lib/sendMessage.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Generic contact form used by the "What you are interested in?" block and the
 * Contact us page. `fields` = [{ name, placeholder, type, required, wide }]
 */
export default function ContactForm({ fields, submitLabel, buttonClass, successText, errorText, className = '' }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, ''])));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error

  const validate = () => {
    const e = {};
    for (const f of fields) {
      const v = values[f.name].trim();
      if (f.required && !v) e[f.name] = 'This field is required.';
      else if (f.type === 'email' && v && !EMAIL_RE.test(v)) e[f.name] = 'Please enter a valid email address.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const payload = Object.fromEntries(fields.map((f) => [f.label || f.placeholder.replace(' *', ''), values[f.name]]));
      await sendMessage(payload);
      setStatus('ok');
      setValues(Object.fromEntries(fields.map((f) => [f.name, ''])));
    } catch {
      setStatus('error');
    }
  };

  const update = (name) => (ev) => {
    setValues((v) => ({ ...v, [name]: ev.target.value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  return (
    <form className={`contact-form ${className}`} onSubmit={onSubmit} noValidate>
      <div className="row">
        {fields.map((f) => {
          const Tag = f.type === 'textarea' ? 'textarea' : 'input';
          return (
            <div key={f.name} className={f.wide || f.type === 'textarea' ? 'col-12' : 'col-12 col-sm-6'}>
              <label className="sr-only" htmlFor={`${className}-${f.name}`}>
                {f.placeholder}
              </label>
              <Tag
                id={`${className}-${f.name}`}
                name={f.name}
                type={f.type === 'textarea' ? undefined : f.type || 'text'}
                className={`form-control${errors[f.name] ? ' has-error' : ''}`}
                placeholder={f.placeholder}
                value={values[f.name]}
                onChange={update(f.name)}
                aria-invalid={Boolean(errors[f.name])}
                rows={f.type === 'textarea' ? 5 : undefined}
              />
              {errors[f.name] && <span className="form-error">{errors[f.name]}</span>}
            </div>
          );
        })}
        <div className="col-12">
          <button type="submit" className={buttonClass} disabled={status === 'sending'}>
            <span className="btn-text">{submitLabel}</span>
          </button>

          {status === 'ok' && (
            <Alert icon={<FaCheck />} title="Yes" text={successText} onClose={() => setStatus('idle')} />
          )}
          {status === 'error' && (
            <Alert icon={<FaExclamationTriangle />} title="No" text={errorText} onClose={() => setStatus('idle')} />
          )}
        </div>
      </div>
    </form>
  );
}

function Alert({ icon, title, text, onClose }) {
  return (
    <section className="alert-box" role="status">
      <button type="button" className="alert-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <span className="alert-icon">{icon}</span>
      <div className="alert-body">
        <span className="alert-title">{title}</span>
        <p className="alert-text">{text}</p>
      </div>
    </section>
  );
}
