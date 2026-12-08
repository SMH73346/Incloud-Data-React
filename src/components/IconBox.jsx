import Img from './Img.jsx';

/** Ark "icon-box-v4": image on top, title, then text paragraphs. */
export default function IconBox({ image, alt, title, children }) {
  return (
    <section className="icon-box">
      <div className="icon-box-image">
        <Img asset={image} alt={alt} className="img-responsive" />
      </div>
      <h3 className="icon-box-title">{title}</h3>
      <div className="icon-box-text">{children}</div>
    </section>
  );
}
