import Background from './Background.jsx';
import AnimatedHeadline from './AnimatedHeadline.jsx';

/** Full-width page banner with background image, colour overlay and rotating headline. */
export default function Hero({ image, overlay, subtitle, words }) {
  return (
    <section className="fg-section hero text-light">
      <Background image={image} overlay={overlay} />
      <div className="container">
        <div className="hero-inner text-center">
          <p className="hero-subtitle">{subtitle}</p>
          <h2 className="hero-title">
            <AnimatedHeadline words={words} />
          </h2>
        </div>
      </div>
    </section>
  );
}
