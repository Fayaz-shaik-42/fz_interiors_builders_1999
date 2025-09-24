import React, { useState } from 'react';
import { Container, Row, Col, Carousel, Button } from 'react-bootstrap';
import Image from 'next/image';

export default function AboutSection() {
  const carouselImages = [
    { src: '/images/about-us-1.jpg', alt: 'Modern Living Room', width: 1920, height: 1080 },
    { src: '/images/about-us-2.jpg', alt: 'Architectural Blueprint', width: 1920, height: 1080 },
    { src: '/images/about-us-3.jpg', alt: 'Contemporary Kitchen', width: 1920, height: 1080 },
    { src: '/images/about-us-4.jpg', alt: 'Construction Site Detail', width: 1920, height: 1080 },
    { src: '/images/about-us-5.jpg', alt: 'Elegant Bedroom', width: 1920, height: 1080 },
    { src: '/images/about-us-6.jpg', alt: 'Exterior Building Design', width: 1920, height: 1080 },
  ];

  const fullAboutText = `At FZ Interiors and Structures, our expertise in interior design and construction is built upon a rich heritage spanning <strong>three generations</strong>. We are driven by a profound passion to transform your unique vision into a meticulously crafted reality. Our unwavering commitment lies in delivering exceptional quality and ensuring absolute client satisfaction in every project we undertake. Our team of skilled professionals takes immense pride in their work, focusing on precise craftsmanship and unparalleled attention to detail. For us, interior design and construction transcend mere services; they represent a dedicated <strong>legacy</strong> of creating <strong>beautiful, functional, and enduring structures</strong> that enhance lives and stand the test of time.`;

  const truncationLength = 250; // Adjust this number for more/less initial text
  const [isExpanded, setIsExpanded] = useState(false);

  const truncatedContent = fullAboutText.substring(0, truncationLength) + '...';

  return (
    <section className="py-5 bg-light border rounded mt-0 mb-4" id="about-section">
      <Container>
        <div className="decorated-heading mb-5">
          <span className="decoration-line">...</span>
          <span className="decoration-bracket"></span>
          <h2
            style={{
              fontFamily: 'Cinzel, serif',
              color: '#8B4513',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.25)',
              fontSize: '3.5rem',
              fontWeight: '700',
              letterSpacing: '0.1em',
              margin: '0 15px',
              position: 'relative',
              zIndex: '1',
            }}
          >
            About Us
          </h2>
          <span className="decoration-bracket"></span>
          <span className="decoration-line">...</span>
        </div>

        <Row className="align-items-center">
          <Col lg={6} md={12} className="mb-4 mb-lg-0">
            <div className="pe-lg-4 text-content-bg">
              {/* Desktop View */}
              <div className="d-none d-md-block">
                <p className="lead" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '1.1rem', color: '#333333', lineHeight: '1.8' }}>
                  <span dangerouslySetInnerHTML={{ __html: fullAboutText }} />
                </p>
              </div>

              {/* Mobile View */}
              <div className="d-md-none">
                <p className="lead" style={{ fontFamily: 'Roboto, sans-serif', fontSize: '1rem', color: '#333333', lineHeight: '1.8' }}>
                  <span dangerouslySetInnerHTML={{ __html: isExpanded ? fullAboutText : truncatedContent }} />
                </p>
                {fullAboutText.length > truncationLength && (
                  <Button
                    variant="link"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-0 mt-2"
                    style={{ color: '#8B4513', textDecoration: 'none', fontWeight: 'bold' }}
                  >
                    {isExpanded ? 'Read Less' : 'Read More'}
                  </Button>
                )}
              </div>
            </div>
          </Col>

          {/* Right Half: Image Carousel */}
          <Col lg={6} md={12}>
            <div className="shadow-lg rounded-3 overflow-hidden">
              <Carousel indicators={false} controls={true} interval={3000} pause="hover">
                {carouselImages.map((image, idx) => (
                  <Carousel.Item key={idx}>
                    <Image
                      className="d-block w-100"
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      style={{ maxHeight: '450px', objectFit: 'cover' }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Scoped Styles for Responsiveness, Custom Border, and New Designs */}
      <style jsx>{`
        #about-section {
          border-color: #dee2e6 !important;
          border-width: 1px;
        }

        /* --- Heading Decoration Styles --- */
        .decorated-heading {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden; /* IMPORTANT: Contains the shine animation */
        }

        .decoration-line {
          font-family: 'Cinzel', serif;
          color: #8B4513;
          font-size: 2rem;
          line-height: 1;
          margin: 0 10px;
        }

        .decoration-bracket {
          font-family: 'Cinzel', serif;
          color: #8B4513;
          font-size: 3.5rem;
          line-height: 1;
          position: relative;
          top: -2px;
        }

        /* --- Shine Animation Styles for h2 (About Us) --- */
        h2 {
            /* Inherits styles from inline style in JSX */
        }

        h2::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
            transform: skewX(-30deg);
            animation: shine 6s infinite; /* CHANGED: Duration from 3s to 6s */
            z-index: 2;
        }

        @keyframes shine {
          0% { left: -100%; }
          50% { left: 100%; }
          100% { left: -100%; }
        }

        /* --- Text Background Styles --- */
        .text-content-bg {
          background-image: linear-gradient(to bottom right, #fffaf0, #f0f0f0);
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
        }

        /* Responsive adjustments */
        @media (max-width: 992px) {
          h2 { font-size: 2.8rem !important; }
          .decorated-heading { margin-bottom: 40px !important; }
          .decoration-line, .decoration-bracket {
            font-size: 2.5rem !important;
          }
        }
        @media (max-width: 768px) {
          h2 { font-size: 2.2rem !important; }
          .decorated-heading { margin-bottom: 30px !important; }
          .decoration-line {
            font-size: 1.5rem !important;
            margin: 0 5px;
          }
          .decoration-bracket {
            font-size: 2.5rem !important;
          }
          .carousel-item :global(img) {
            max-height: 300px !important;
          }
          .text-content-bg {
            padding: 20px;
          }
        }
        @media (max-width: 576px) {
          h2 { font-size: 1.8rem !important; }
          .decorated-heading { margin-bottom: 25px !important; }
          .decoration-line { font-size: 1.2rem !important; }
          .decoration-bracket { font-size: 2rem !important; }
          .carousel-item :global(img) {
            max-height: 250px !important;
          }
        }
      `}</style>
    </section>
  );
}