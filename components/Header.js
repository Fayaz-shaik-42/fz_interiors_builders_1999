import { Navbar, Nav, Container, Form, FormSelect } from 'react-bootstrap';
import Link from 'next/link';
import Head from 'next/head';

export default function Header() {
  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Roboto:wght@500&display=swap"
          rel="stylesheet"
        />
        {/* Bootstrap Icons (if not already included globally) */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"></link>
      </Head>

      <Navbar
        expand="lg"
        fixed="top"
        style={{
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
          zIndex: 1050,
        }}
        className="py-1"
      >
        <Container fluid="md" className="d-flex justify-content-between align-items-center">
         
          <div className="d-flex align-items-center flex-wrap flex-md-nowrap navbar-brand m-0">
            <Link href="/" className="me-2">
              <img
                src="/images/Logo 1 enhanced.png"
                alt="Logo"
                height="80"
                className="logo-img"
                style={{ objectFit: 'contain', cursor: 'pointer' }}
              />
            </Link>
            <img
              src="/images/Logo 2 enhanced.png"
              alt="Logo"
              height="80"
              className="me-3 logo-img"
              style={{ objectFit: 'contain' }}
            />
            {/* Slogan with Shine Effect - NOW includes its original styles in CSS */}
            <div className="slogan-text ms-3">Your Vision, Our Craft</div>
          </div>

          {/* Contact Button & Navbar Toggle */}
          <div className="d-flex align-items-center">
            {/* NEW: Wrapper for Contact Button to apply shine edges effect */}
            <div className="contact-btn-outer-wrapper">
              <Link
                href="/contact"
                aria-label="Navigate to contact page"
                className="btn d-flex align-items-center justify-content-center py-2 px-3 custom-contact-btn"
                style={{
                  fontWeight: '500',
                  fontFamily: "'Roboto', sans-serif",
                  textDecoration: 'none',
                  backgroundColor: '#ffffff', // Explicitly set for shine effect masking
                  color: '#333333',
                  border: '3px solid #8B4513',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s ease',
                  position: 'relative', // Ensure content is above shine
                  zIndex: 2,           // Ensure content is above shine
                }}
              >
                <i className="bi bi-telephone-fill me-2"></i>
                Contact Us for a Quick Estimate
              </Link>
            </div>
            <Navbar.Toggle aria-controls="basic-navbar-nav" className="ms-2" />
          </div>
        </Container>

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end px-3">
          <Form className="w-100 w-md-auto mt-2 mt-md-0">
            {/* REMOVED: shine from dropdown; back to original dropdown */}
            <FormSelect
              aria-label="Quick select categories"
              className="highlighted-dropdown"
              style={{
                fontWeight: '500',
                backgroundColor: '#ffffff',
                border: '3px solid #8B4513',
                color: '#333333',
                fontFamily: "'Roboto', sans-serif",
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
                height: '45px',
                fontSize: '1rem',
                minWidth: '300px',
              }}
              defaultValue=""
              onChange={(e) => {
                const path = e.target.value;
                if (path) window.location.href = path;
              }}
            >
              <option value="" disabled>
                Quick Select Categories
              </option>
              <option value="/interior">Interior</option>
              <option value="/buildings">Buildings</option>
            </FormSelect>
          </Form>
        </Navbar.Collapse>
      </Navbar>

      
      <style jsx>{`
        /* --- NEW: Slogan Glow/Spark at Edges --- */
        .slogan-text {
          /* RESTORED Original Slogan Styles */
          font-size: 1.6rem;
          font-weight: 700;
          font-family: 'Cinzel', serif; /* RESTORED FONT */
          color: #8B4513;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25); /* Base shadow */
          
          /* Animation related styles */
          position: relative; 
          z-index: 1;
          animation: glow-slogan-text 4s infinite ease-in-out; /* Subtle glow animation */
        }

        @keyframes glow-slogan-text {
            0%, 100% {
                text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25),
                             0 0 0px #fff; /* Base shadow, no extra glow */
            }
            50% {
                text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25),
                             0 0 8px rgba(255, 255, 255, 0.7); /* Subtle white glow */
            }
        }

        /* --- NEW: Contact Button Enhanced Shine Edges Styles --- */
        .contact-btn-outer-wrapper {
            position: relative;
            display: inline-flex;
            border-radius: 0.375rem; /* Match button's border-radius */
            overflow: hidden; /* Crucial to clip the rotating shine */
            z-index: 1; /* Ensure it sits below the navbar's toggle button and other elements if needed */
        }

        .contact-btn-outer-wrapper::before {
            content: '';
            position: absolute;
            inset: -5px; /* Creates a slight overlap on the border itself for prominence */
            background: conic-gradient(
                from var(--angle, 0deg),
                transparent 0%,
                #ffffff 10%, /* Brighter white part of the shine, narrower band */
                transparent 15%
            );
            filter: blur(1px); /* Soften the glow slightly */
            animation: rotate-border-shine 6s linear infinite; /* Slightly faster, but still slow */
            z-index: -1; /* Behind the button content */
            border-radius: inherit; /* Inherit the wrapper's border-radius */
            pointer-events: none; /* Allow clicks to pass through */
        }

        @keyframes rotate-border-shine {
            to {
                transform: rotate(360deg);
            }
        }
        
        .highlighted-dropdown:hover {
          background-color: #f9f9f9;
        }

        @media (max-width: 768px) {
          .logo-img {
            height: 50px !important;
          }

          .slogan-text {
            font-size: 1.2rem !important;
            margin-left: 10px !important;
            text-align: center;
          }
        }
      `}</style>

      {/* Prevent content overlap and Custom Hover Styles */}
      <style global jsx>{`
        /* It's good practice to define --angle custom property for conic-gradient animation
           if not already in a global CSS file, or rely on browser's @property support */
        /* @property --angle {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        } */

        body {
          padding-top: 110px; /* Adjust this value if needed after testing */
        }

        /* Custom hover effect for the Contact Us button */
        .custom-contact-btn:hover {
          background-color: #f9f9f9 !important; /* Slightly off-white background on hover */
          color: #8B4513 !important; /* Brown text on hover */
          border-color: #8B4513 !important; /* Keep brown border on hover */
        }
      `}</style>
    </>
  );
}
