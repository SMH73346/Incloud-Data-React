import Seo from '../components/Seo.jsx';
import Button from '../components/Button.jsx';
import Footer from '../components/Footer.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found - InCloud Digital & Data" />
      <meta name="robots" content="noindex" />
      <section className="fg-section not-found text-center">
        <div className="container">
          <h1>404</h1>
          <p>Sorry, the page you are looking for could not be found.</p>
          <Button to="/" variant="solid">
            Back to home
          </Button>
        </div>
      </section>
      <Footer />
    </>
  );
}
