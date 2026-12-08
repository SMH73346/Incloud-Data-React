/** Centered "section-heading": large light title with a sub line. */
export default function SectionHeading({ title, subtitle, as: Tag = 'h2' }) {
  const lines = Array.isArray(subtitle) ? subtitle : subtitle ? [subtitle] : [];
  return (
    <section className="section-heading">
      <Tag className="section-heading-title">{title}</Tag>
      {lines.length > 0 && (
        <p className="section-heading-subtitle">
          {lines.map((l, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {l}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
