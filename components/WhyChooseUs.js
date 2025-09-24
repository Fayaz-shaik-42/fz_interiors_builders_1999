import { Carousel, Container, Row, Col } from 'react-bootstrap';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function WhyChooseUs() {
  const [isMobile, setIsMobile] = useState(false); // State to track if it's a mobile view

  // Effect to determine screen size on component mount and resize
  useEffect(() => {
    const handleResize = () => {
      // Define your mobile breakpoint here (e.g., Bootstrap's md breakpoint is 768px)
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    handleResize();

    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up event listener on component unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Empty dependency array means this runs once on mount and cleans up on unmount

  // Data for 10 dummy customers
  const customers = [
    { name: 'John Doe', stars: 5, review: 'Exceptional craftsmanship and attention to detail! Our project turned out even better than we envisioned.', image: 'c_1.jpg' },
    { name: 'Priya Sharma', stars: 4, review: 'The team was incredibly professional and delivered high-quality work. Highly recommended for their dedication.', image: 'c_2.jpg' },
    { name: 'Ravi Kumar', stars: 5, review: 'Truly outstanding! They handled every challenge with expertise and delivered on time, every time.', image: 'c_3.jpg' },
    { name: 'Sarah Lee', stars: 4, review: 'Great communication and a smooth process from start to finish. We are very satisfied with the results.', image: 'c_4.jpg' },
    { name: 'David Chen', stars: 5, review: 'Flawless execution! Their innovative approach solved complex problems efficiently. A top-tier service.', image: 'c_5.jpg' },
    { name: 'Maria Garcia', stars: 3, review: 'Good service, though there were some minor delays. The final product was still up to standard.', image: 'c_6.jpg' },
    { name: 'Ahmed Khan', stars: 5, review: 'Reliable and skilled. They are transparent about costs and progress, which we highly appreciate.', image: 'c_7.jpg' },
    { name: 'Jessica Wang', stars: 4, review: 'Impressed by their professionalism and the quality of their work. They are a joy to collaborate with.', image: 'c_8.jpg' },
    { name: 'Oliver Twist', stars: 5, review: 'They exceeded all expectations! The finish is superb, and the team was a pleasure to work with.', image: 'c_9.jpg' },
    { name: 'Emily White', stars: 4, review: 'A solid choice for any building project. They provided thoughtful solutions and kept us informed.', image: 'c_10.jpg' },
  ];

  // Data for 5 dummy professionals (Engineers, Architects, Builders)
  const professionals = [
    { name: 'Mr. Tony', designation: 'Architect', description: 'Innovative designs and profound understanding of structures. A true visionary.', image: 'e1.jpg' },
    { name: 'Ms. Natasha', designation: 'Site Engineer', description: 'Exceptional site management and problem-solving skills. Keeps projects on track.', image: 'e2.jpg' },
    { name: 'Mr. Bruce', designation: 'Builder', description: 'Delivers high-quality construction with great efficiency and reliability.', image: 'e3.jpg' },
    { name: 'Dr. Emily', designation: 'Structural Engineer', description: 'Expert in complex structural analysis ensuring safety and durability.', image: 'e4.jpg' },
    { name: 'Ms. Chloe', designation: 'Interior Architect', description: 'Blends aesthetics with functionality, creating stunning and practical spaces.', image: 'e5.jpg' },
  ];

  // Data for 10 dummy crew members
  const crew = [
    { name: 'Rajesh Kumar', designation: 'Head Mason', experience: '15 years', image: 's1.jpg' },
    { name: 'Arjun Singh', designation: 'Electrician', experience: '12 years', image: 's2.jpg' },
    { name: 'Priya Devi', designation: 'Plumber', experience: '8 years', image: 's3.jpg' },
    { name: 'Amit Sharma', designation: 'Carpenter', experience: '10 years', image: 's4.jpg' },
    { name: 'Seema Reddy', designation: 'Painter', experience: '7 years', image: 's5.jpg' },
    { name: 'Vikas Gupta', designation: 'Welder', experience: '14 years', image: 's6.jpg' },
    { name: 'Kiran Rao', designation: 'Site Supervisor', experience: '18 years', image: 's7.jpg' },
    { name: 'Deepak Yadav', designation: 'Fabricator', experience: '9 years', image: 's8.jpg' },
    { name: 'Anjali Verma', designation: 'Interior Finisher', experience: '6 years', image: 's9.jpg' },
    { name: 'Suresh Menon', designation: 'HVAC Technician', experience: '11 years', image: 's10.jpg' },
  ];

  // Helper function to render star ratings
  const renderStars = (count) => {
    let stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < count) {
        stars.push(<span key={i} className="text-warning">⭐</span>); // Filled star
      } else {
        stars.push(<span key={i} className="text-secondary">☆</span>); // Empty star (faded)
      }
    }
    return stars;
  };

  // Function to chunk the customers array dynamically based on isMobile state
  const getCustomerChunks = () => {
    const chunkSize = isMobile ? 1 : 3; // 1 per slide for mobile, 3 per slide for desktop
    const chunks = [];
    for (let i = 0; i < customers.length; i += chunkSize) {
      chunks.push(customers.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const customerChunks = getCustomerChunks(); // Get chunks based on current screen size

  // Function to chunk the professionals array dynamically
  const getProfessionalsChunks = () => {
    const chunkSize = isMobile ? 1 : 3; // 1 per slide for mobile, 3 per slide for desktop
    const chunks = [];
    for (let i = 0; i < professionals.length; i += chunkSize) {
      chunks.push(professionals.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const professionalsChunks = getProfessionalsChunks(); // Get chunks based on current screen size

  // Function to chunk the crew array dynamically
  const getCrewChunks = () => {
    const chunkSize = isMobile ? 2 : 5; // 2 per slide for mobile, 5 per slide for desktop
    const chunks = [];
    for (let i = 0; i < crew.length; i += chunkSize) {
      chunks.push(crew.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const crewChunks = getCrewChunks(); // Get chunks based on current screen size

  // Define the inline style object for headings
  const headingStyle = {
    fontFamily: 'Cinzel',
    color: '#8B4513', // Saddlebrown color
  };

  return (
    <section
      className={`py-5 bg-light ${isMobile ? 'px-0' : 'px-5'}`}
      id="team-section"
    >
      <div
        className={`rounded-4 shadow-lg mb-5 ${isMobile ? 'mx-2' : 'p-5'}`}
        style={{ backgroundColor: '#F5F0EB' }}
      >
        <Container fluid="md">
          <h2 className="text-center mb-5" style={headingStyle}>Why Choose Us</h2>

          {/* Customers: Valuable Words section */}
          <h4 className="mb-3" style={headingStyle}>Customers: Valuable Words</h4>
          <Carousel className="mb-5" indicators={false} interval={2000}>
            {customerChunks.map((chunk, chunkIndex) => (
              <Carousel.Item key={chunkIndex}>
                <Row className="justify-content-center gx-4">
                  {chunk.map((customer, customerIndex) => (
                    <Col
                      key={customerIndex}
                      xs={12}
                      md={isMobile ? 12 : 4}
                      className="d-flex flex-column align-items-center justify-content-start"
                    >
                      <div className={`
                        text-center p-4 bg-white shadow-sm rounded-3 my-3
                        ${isMobile ? '' : 'h-100 d-flex flex-column justify-content-center'}
                        align-items-center
                      `}>
                        <Image
                          src={`/images/user_images/${customer.image}`}
                          alt={`Customer ${customer.name}`}
                          width={100}
                          height={100}
                          className="rounded-circle mb-3 border border-secondary"
                        />
                        <h5 className="mb-1">{customer.name}</h5>
                        <div className="mb-2">{renderStars(customer.stars)}</div>
                        <p className="mb-0 small text-dark">“{customer.review}”</p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>

          {/* Trusted by Engineers, Architects, Builders section */}
          <h4 className="my-5" style={headingStyle}>Trusted by Engineers, Architects, Builders</h4>
          <Carousel className="mb-5" indicators={false} interval={2000}>
            {professionalsChunks.map((chunk, chunkIndex) => (
              <Carousel.Item key={chunkIndex}>
                <Row className="justify-content-center gx-4">
                  {chunk.map((professional, professionalIndex) => (
                    <Col
                      key={professionalIndex}
                      xs={12}
                      md={isMobile ? 12 : 4}
                      className="d-flex flex-column align-items-center justify-content-start"
                    >
                      <div className={`
                        text-center p-4 bg-white shadow-sm rounded-3 my-3
                        ${isMobile ? '' : 'h-100 d-flex flex-column justify-content-center'}
                        align-items-center
                      `}>
                        <Image
                          src={`/images/engineers_images/${professional.image}`}
                          alt={`Professional ${professional.name}`}
                          width={100}
                          height={100}
                          className="rounded-circle mb-3 border border-secondary"
                        />
                        <h5 className="mb-1">{professional.name}</h5>
                        <p className="mb-2 text-muted">{professional.designation}</p>
                        <p className="mb-0 small text-dark">“{professional.description}”</p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>

          {/* Our Skilled & Loyal Crew section */}
          <h4 className="my-5" style={headingStyle}>Our Skilled & Loyal Crew</h4>
          {/* Added 'crew-carousel' class for custom styling of arrows */}
          {/* interval={null} ensures it's manual scroll, not auto-playing */}
          <Carousel indicators={false} interval={2000} wrap={true} className="crew-carousel">
            {crewChunks.map((chunk, chunkIndex) => (
              <Carousel.Item key={chunkIndex}>
                {/* Added responsive horizontal padding to move content away from arrows */}
                <Row className="justify-content-center align-items-center text-center px-4 px-md-5">
                  {chunk.map((member, memberIndex) => (
                    <Col
                      key={memberIndex}
                      xs={isMobile ? 6 : 'auto'}
                      className="d-flex flex-column align-items-center justify-content-start p-2"
                      style={!isMobile ? { flexBasis: '20%', maxWidth: '20%' } : {}}
                    >
                      <Image
                        src={`/images/crew_images/${member.image}`}
                        alt={`Crew Member ${member.name}`}
                        width={80}
                        height={80}
                        className="rounded-circle mb-2 border border-secondary"
                      />
                      <h6 className="mb-0">{member.name}</h6>
                      <p className="small mb-0 text-muted">{member.designation}</p>
                      <p className="small mb-0 text-dark">Exp: {member.experience}</p>
                    </Col>
                  ))}
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </div>
    </section>
  );
}