import { Link } from 'react-router-dom';

/**
 * Ark "btn-base-brd-slide" button.
 * variant: solid | outline | outline-light | ghost | dark
 * size: sm | md
 */
export default function Button({
  href,
  to,
  children,
  variant = 'solid',
  size = 'md',
  shape = 'pill',
  icon,
  external,
  className = '',
  ...rest
}) {
  const cls = `btn btn-${variant} btn-${size} btn-${shape} ${className}`.trim();
  const content = (
    <>
      <span className="btn-text">{children}</span>
      {icon && <span className="btn-icon">{icon}</span>}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  if (href) {
    const ext = external ?? /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
