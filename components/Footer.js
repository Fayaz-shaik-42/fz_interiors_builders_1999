// components/Footer.js
export default function Footer() {
  return (
    <>
      {/* Top Call-To-Action Banner */}
      <div className="bg-primary-subtle p-4 d-flex justify-content-between align-items-center flex-wrap">
        <div>
          <h5 className="mb-1 fw-semibold">Ready for a next project?</h5>
          <p className="mb-0">Let's get started!</p>
        </div>
        <a href="/contact" className="btn btn-dark mt-2 mt-md-0">Contact us</a>
      </div>

      {/* Main Footer */}
      <footer className="bg-dark text-white pt-3 pb-2">
        <div className="container">
          <div className="row text-center text-md-start align-items-start">

            {/* Brand - Full width left */}
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold">FZ Interiors & Structures</h4>
              <p>Since 1999</p>
            </div>

            {/* Categories */}
            <div className="col-md-2 mb-4">
              <h6 className="text-uppercase fw-semibold mb-2" style={{ fontSize: '1.1rem' }}>Categories</h6>
              <ul className="list-unstyled mb-0">
                <li><a href="/interior" className="text-white text-decoration-none">Interior</a></li>
                <li><a href="/buildings" className="text-white text-decoration-none">Exterior</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="col-md-2 mb-4">
              <h6 className="text-uppercase fw-semibold mb-2" style={{ fontSize: '1.1rem' }}>Company</h6>
              <ul className="list-unstyled mb-0">
                <li><a href="/" className="text-white text-decoration-none">Home</a></li>
                <li><a href="/#about-section" className="text-white text-decoration-none">About Us</a></li>
              </ul>
            </div>

            {/* Social Icons */}
            <div className="col-md-4 mb-4">
              <h6 className="text-uppercase fw-semibold mb-2" style={{ fontSize: '1.1rem' }}>Follow us</h6>
              <div className="d-flex gap-3 justify-content-center justify-content-md-start">
                <a href="https://www.facebook.com/your-page-name" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><i className="bi bi-facebook"></i></a>
                <a href="https://www.instagram.com/your-username" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><i className="bi bi-instagram"></i></a>
                <a href="https://wa.me/+919121843119" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><i className="bi bi-whatsapp"></i></a>
                <a href="mailto:your-email@gmail.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4"><i className="bi bi-envelope"></i></a>
              </div>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}
