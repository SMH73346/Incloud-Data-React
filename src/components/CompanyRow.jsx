import { FaAngleDoubleRight } from 'react-icons/fa';
import Img from './Img.jsx';
import Button from './Button.jsx';

/** One company on the Group page: logo left (5/12), details right (7/12). */
export default function CompanyRow({ image, alt, name, tagline, text, url }) {
  return (
    <section className="fg-section company-row">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-5">
            <Img asset={image} alt={alt} className="img-responsive company-logo" />
          </div>
          <div className="col-12 col-md-7">
            <div className="company-heading">
              <h3>{name}</h3>
              <h4>{tagline}</h4>
              <div className="divider" />
            </div>
            <p className="company-text">
              {text.split('\n').map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
            <div className="company-button">
              <Button href={url} variant="outline" size="sm" icon={<FaAngleDoubleRight />}>
                VIEW WEBSITE
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
