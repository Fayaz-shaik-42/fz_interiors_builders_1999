import Head from 'next/head';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Form, Button, Row, Col, Carousel, Modal } from 'react-bootstrap';
import emailjs from '@emailjs/browser';

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Lakshadweep', 'Puducherry',
];

const adImages = [
  {
    src: '/ads/furniture sale ad.avif',
    alt: 'Modern Furniture Sale – Style Your Home Today',
  },
  {
    src: '/ads/construction sale ad.avif',
    alt: 'Building Dreams – Residential & Commercial Projects Ongoing',
  },
  {
    src: '/ads/sale ad.jpeg',
    alt: 'Exclusive Real Estate Deals – Your Dream Home Awaits!',
  }
];

const companyLogos = [
  { src: '/images/Logo 1 enhanced.png', alt: 'Company Logo One', width: 100, height: 60 },
];

export default function Contact() {
  const form = useRef();
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_92ua9xr',
      'template_wy26ijh',
      form.current,
      '34RzXlp8pt8mO34pm'
    )
    .then((result) => {
      console.log('Email sent successfully!', result.text);
      setModalMessage('Your message has been sent!');
      setShowModal(true);
      form.current.reset();
    }, (error) => {
      console.error('Error submitting form:', error.text);
      setModalMessage('Submission failed. Please try again.');
      setShowModal(true);
    });
  };

  return (
    <>
      <Head>
        <title>Contact Us</title>
        <meta name="description" content="Get in touch with us" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container-fluid bg-light py-4 border-bottom d-flex align-items-center" style={{ minHeight: '200px' }}>
        <div className="container text-center">
          <h2 className="mb-3 text-secondary">Our Partners & Promotions</h2>
          <Carousel indicators={false} controls={true} interval={3000}>
            {adImages.map((ad, idx) => (
              <Carousel.Item key={idx}>
                <img
                  className="d-block w-100"
                  src={ad.src}
                  alt={ad.alt}
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                  <h5 className="bg-dark bg-opacity-50 d-inline-block px-3 py-1 rounded text-white fw-semibold">
                    {ad.alt}
                  </h5>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
      </div>

      <div className="container-fluid py-5" style={{ backgroundColor: '#fff', minHeight: 'calc(100vh - 200px)' }}>
        <div className="container">
          <Row className="gx-0 shadow-lg rounded overflow-hidden">
            <Col xs={12} md={6} className="p-4 p-md-5" style={{ backgroundColor: '#fff', color: '#333' }}>
              <div className="d-flex align-items-center mb-4">
                {companyLogos.map((logo, idx) => (
                  <Link key={idx} href="/" passHref>
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="img-fluid me-2"
                      style={{ width: logo.width, height: logo.height, objectFit: 'contain', cursor: 'pointer' }}
                    />
                  </Link>
                ))}
                <h1 className="fw-bold m-0" style={{ color: '#343a40', fontFamily: "'Cinzel', serif" }}>
                  CONTACT US
                </h1>
              </div>

              <Form ref={form} onSubmit={sendEmail}>
                <Form.Group controlId="name" className="mb-3">
                  <Form.Label className="visually-hidden">Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="from_name"
                    placeholder="Name"
                    className="form-control-lg rounded-pill"
                    required
                  />
                </Form.Group>

                <Form.Group controlId="state" className="mb-3">
                  <Form.Label className="visually-hidden">State</Form.Label>
                  <Form.Select
                    name="state"
                    className="form-control-lg rounded-pill"
                    required
                  >
                    <option value="">-- Select State --</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="phone" className="mb-3">
                  <Form.Label className="visually-hidden">Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    className="form-control-lg rounded-pill"
                    required
                  />
                </Form.Group>

                <Form.Group controlId="email" className="mb-4">
                  <Form.Label className="visually-hidden">e-mail</Form.Label>
                  <Form.Control
                    type="email"
                    name="from_email"
                    placeholder="e-mail"
                    className="form-control-lg rounded-pill"
                  />
                </Form.Group>

                <Form.Group controlId="description" className="mb-4">
                  <Form.Label className="visually-hidden">Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="message"
                    placeholder="Your Message (Optional)"
                    className="form-control-lg rounded-3"
                  />
                </Form.Group>

                <div className="text-center">
                  <Button
                    type="submit"
                    className="btn-lg w-75 fw-bold rounded-pill"
                    style={{ backgroundColor: '#D4AF37', borderColor: '#D4AF37', color: '#fff' }}
                  >
                    Submit
                  </Button>
                </div>

                <Row className="mt-5 mb-3 justify-content-center">
                  <Col xs={12} md={6} className="text-center">
                    <h6 className="text-uppercase fw-semibold mb-2" style={{ fontSize: '1.1rem', color: '#343a40' }}>Follow Us</h6>
                    <div className="d-flex gap-3 justify-content-center">
                      <a href="https://www.instagram.com/infy_attractions_fz/" target="_blank" rel="noopener noreferrer" className="text-dark fs-4">
                        <i className="bi bi-instagram" style={{ fontSize: '1.5rem' }}></i>
                      </a>
                      <a href="https://wa.me/919121843119" target="_blank" rel="noopener noreferrer" className="text-dark fs-4">
                        <i className="bi bi-whatsapp" style={{ fontSize: '1.5rem' }}></i>
                      </a>
                      <a href="mailto:bashask9440@gmail.com" target="_blank" rel="noopener noreferrer" className="text-dark fs-4">
                        <i className="bi bi-envelope" style={{ fontSize: '1.5rem' }}></i>
                      </a>
                    </div>
                  </Col>
                </Row>
              </Form>
            </Col>

            <Col
              xs={12}
              md={6}
              className="d-flex align-items-center justify-content-center p-4 p-md-5"
              style={{
                backgroundImage: 'url("/contact/contact.avif")',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                minHeight: '400px',
                borderTopRightRadius: '0.5rem',
                borderBottomRightRadius: '0.5rem',
              }}
            >
            </Col>
          </Row>
        </div>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Contact Form</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalMessage}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}