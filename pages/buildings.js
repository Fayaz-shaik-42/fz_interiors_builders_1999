'use client';
import React, { useState } from 'react';
import { Container, Row, Col, Card, Modal, Carousel } from 'react-bootstrap';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

const categoryData = [
  {
    title: 'Residential Building',
    images: [
      '/images/building_images/resident/rs4.jpg',
      '/images/building_images/resident/rs1.jpeg',
      '/images/building_images/resident/rs2.jpg',
      '/images/building_images/resident/rs3.jpg',
    ],
    experience: 'Over 15 years of delivering luxury and affordable housing solutions with precision and elegance.',
    quality: 'Engineered structures built with modern standards, safety codes, and contemporary aesthetics.',
    reviews: ['"A truly professional team for my dream villa." – Shalini R.', '"They were transparent and timely throughout." – Kumar V.'],
    material: 'We use Grade-A cement, high-tensile TMT bars, and energy-efficient blocks for long-lasting builds.',
  },
  {
    title: 'Commercial Buildings',
    images: [
      '/images/building_images/commercial/cb_logo.jpg',
      '/images/building_images/commercial/cb1.jpg',
      '/images/building_images/commercial/cb2.jpg',
      '/images/building_images/commercial/cb3.jpg',
    ],
    experience: '10+ years of constructing retail spaces, malls, and office environments across the region.',
    quality: 'Emphasis on footfall flow, safety, fire resistance, and contemporary design for functional spaces.',
    reviews: ['"My showroom stands out beautifully." – Manoj P.', '"Turnkey execution was smooth and on-budget." – Sneha L.'],
    material: 'We use glass facades, reinforced concrete, HVAC provisions, and insulation-based exteriors.',
  },
  {
    title: 'Institutional Buildings',
    images: [
      '/images/building_images/industrial/is_logo.jpg',
      '/images/building_images/industrial/is1.jpg',
      '/images/building_images/industrial/is2.jpg',
      '/images/building_images/industrial/is3.jpg',
    ],
    experience: 'Delivered over 20 institutions from schools to research labs with focus on utility and compliance.',
    quality: 'Soundproofing, ventilation, accessibility, and space planning are key strengths.',
    reviews: ['"Reliable and experienced builders for our school." – Principal R.', '"Solid foundation and functional layout." – Dr. Meena K.'],
    material: 'Use of AAC blocks, fire-rated doors, noise-dampening tiles, and structured cabling infrastructure.',
  },
  {
    title: 'Recreational Structures',
    images: [
      '/images/building_images/recreational/rc_logo.jpg',
      '/images/building_images/recreational/rc1.jpg',
      '/images/building_images/recreational/rc2.jpg',
    ],
    experience: 'Built sports complexes, halls, and entertainment zones with immersive experiences.',
    quality: 'Specialized acoustics, ventilation, and spatial openness make our builds standout.',
    reviews: ['"Perfect lighting and finishing for our auditorium." – Rahul J.', '"Spacious and well-designed layout." – Event Manager S.'],
    material: 'Premium acoustic panels, epoxy flooring, and lightweight steel for wide spans.',
  },
  {
    title: 'Carpentry Works',
    images: [
      '/images/building_images/carpentery/cw_logo.jpg',
      '/images/building_images/carpentery/cw1.jpg',
      '/images/building_images/carpentery/cw2.jpg',
      '/images/building_images/carpentery/cw3.jpg',
    ],
    experience: 'Custom wardrobes, beds, kitchen units, and wooden paneling for over 12 years.',
    quality: 'Polished finishes, custom-fit cabinetry, and ergonomic designs.',
    reviews: ['"Flawless woodwork for my living room." – Tara D.', '"Elegant finishes and fine joints." – Vignesh R.'],
    material: 'BWP-grade plywood, teak wood, laminated MDF, marine ply, and water-resistant adhesives.',
  },
  {
    title: 'Plumbing Services',
    images: [
      '/images/building_images/plumbing/pb_logo.jpg',
      '/images/building_images/plumbing/pb1.jpg',
      '/images/building_images/plumbing/pb2.jpg',
      '/images/building_images/plumbing/pb3.jpg',
    ],
    experience: 'Experienced team for all water supply, drainage, and sanitation work.',
    quality: 'Neat joints, concealed pipelines, and pressure-tested systems.',
    reviews: ['"Leak-free installation in all bathrooms." – Shreya G.', '"Fast service and quality fittings." – Anil D.'],
    material: 'CPVC/UPVC pipelines, Grohe/Jaguar fittings, and anti-rust valves.',
  },
  {
    title: 'Electrical Works',
    images: [
      '/images/building_images/electrical/ew_logo.jpg',
      '/images/building_images/electrical/ew1.jpg',
      '/images/building_images/electrical/ew2.jpg',
      '/images/building_images/electrical/ew3.jpg',
    ],
    experience: 'Certified electricians for homes, industries, and automation projects.',
    quality: 'Zero spark install, shock-proof switches, and energy-optimized circuits.',
    reviews: ['"Neat and safe wiring for our house." – Ramesh N.', '"Even added automation features." – Yamini V.'],
    material: 'FRLS cables, branded MCBs (L&T, Havells), and smart home controls.',
  },
  {
    title: 'Painting & Finishing',
    images: [
      '/images/building_images/painting/pf_logo.jpg',
      '/images/building_images/painting/pf1.jpg',
      '/images/building_images/painting/pf2.jpg',
      '/images/building_images/painting/pf3.jpg',
    ],
    experience: 'More than 8 years painting villas, commercial blocks, and textured walls.',
    quality: 'No-drip finish, sharp lines, and multiple coat layering technique.',
    reviews: ['"Color combinations are vibrant and modern." – Swetha N.', '"Loved their wall textures and clean-up process." – Dev P.'],
    material: 'Asian Paints Royale, Dulux weather shield, Nippon emulsion, wall putty, and exterior primers.',
  }
];

export default function BuildingsPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleOpen = (category) => {
    setSelectedCategory(category);
    setShowModal(true);
  };

  return (
    <>
      <Head>
        <title>Our Services - FZ Interiors & Structures</title>
        <meta name="description" content="Explore our services in construction, design, and home improvement." />
      </Head>

      <Header />

      <div className="buildings-page-section">
        <Container className="my-5 py-5 buildings-page-block text-center">
          <div className="decorated-heading mb-4">
            <span className="decoration-line"></span>
            <span className="decoration-bracket"></span>
            <h1 className="main-page-heading">Our Service Categories</h1>
            <span className="decoration-bracket"></span>
            <span className="decoration-line"></span>
          </div>
          <p className="lead page-description-text">
            Discover expert solutions tailored to every aspect of your construction and renovation needs.
          </p>

          <Row className="mt-5">
            {categoryData.map((cat, idx) => (
              <Col key={idx} md={4} className="mb-4">
                <Card className="h-100 shadow-sm clickable" onClick={() => handleOpen(cat)}>
                  <Card.Img variant="top" src={cat.images[0]} style={{ height: '220px', objectFit: 'cover' }} />
                  <Card.Body>
                    <Card.Title style={{ color: '#8B4513', fontWeight: 'bold' }}>{cat.title}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedCategory?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedCategory && (
            <>
              <Carousel className="mb-4" interval={2500} pause="hover">
                {selectedCategory.images.map((img, i) => (
                  <Carousel.Item key={i} className="text-center">
                    <img src={img} alt={selectedCategory.title} className="carousel-img" />
                  </Carousel.Item>
                ))}
              </Carousel>

              <h5><strong>Experience</strong></h5>
              <p>{selectedCategory.experience}</p>

              <h5><strong>Quality of Work</strong></h5>
              <p>{selectedCategory.quality}</p>

              <h5><strong>Customer Experience</strong></h5>
              <Carousel indicators={false} interval={3000} pause="hover">
                {selectedCategory.reviews.map((review, i) => (
                  <Carousel.Item key={i}>
                    <blockquote className="blockquote text-center">
                      <p className="mb-0">{review}</p>
                    </blockquote>
                  </Carousel.Item>
                ))}
              </Carousel>

              <h5 className="mt-4"><strong>Material Quality</strong></h5>
              <p>{selectedCategory.material}</p>
            </>
          )}
        </Modal.Body>
      </Modal>

      <Footer />

      <style jsx>{`
        .buildings-page-section {
          background-color: #f8f8f8;
        }
        .buildings-page-block {
          background-image: linear-gradient(to bottom right, #fffaf0, #f0f0f0);
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid #e0e0e0;
          max-width: 1200px;
        }
        .decorated-heading {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .decoration-line, .decoration-bracket {
          font-family: 'Cinzel', serif;
          color: #8B4513;
        }
        .decoration-line {
          font-size: 2rem;
          margin: 0 10px;
        }
        .decoration-bracket {
          font-size: 3.5rem;
        }
        .main-page-heading {
          font-family: 'Cinzel', serif;
          color: #8B4513;
          font-size: 3.5rem;
          font-weight: 700;
        }
        .page-description-text {
          font-family: 'Roboto', sans-serif;
          color: #555;
          max-width: 800px;
          margin: 0 auto 2rem auto;
        }
        .clickable {
          cursor: pointer;
          transition: transform 0.2s;
        }
        .clickable:hover {
          transform: scale(1.03);
        }
        .carousel-img {
          width: 100%;
          max-width: 600px;
          height: 350px;
          object-fit: cover;
          border-radius: 10px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .carousel-img {
            width: 100%;
            height: auto;
            max-height: 250px;
            object-fit: contain;
          }
        }
      `}</style>
    </>
  );
}
