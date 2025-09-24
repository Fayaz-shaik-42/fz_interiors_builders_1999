// components/CategoriesSection.js
import React, { useEffect, useRef } from 'react';
import { Container, Button } from 'react-bootstrap';
import Image from 'next/image';
import Link from 'next/link';

export default function CategoriesSection() {
  // IMPORTANT: Using your ACTUAL image file names from your public/images folder
  // You MUST ensure these files are present in your public/images directory.
  // ALSO: Update width and height with the ACTUAL dimensions of your images for best performance!
  // I've used common landscape dimensions (800x600) as a starting point for Next/Image props.
  const interiorImages = [
    { src: '/images/interior/Modern Interior Design 1.jpg', alt: 'Modern Interior Design', width: 800, height: 600 },
    { src: '/images/interior/Elegant Living Room.png', alt: 'Elegant Living Room', width: 800, height: 600 },
    { src: '/images/interior/Contemporary Kitchen.png', alt: 'Contemporary Kitchen', width: 800, height: 600 },
    { src: '/images/interior/Stylish Bedroom.jpg', alt: 'Stylish Bedroom', width: 800, height: 600 },
    { src: '/images/interior/Office Interior.jpg', alt: 'Office Interior', width: 800, height: 600 },
    { src: '/images/interior/Bathroom Design.png', alt: 'Bathroom Design', width: 800, height: 600 },
  ];

  const buildingImages = [
    { src: '/images/building/Modern Building Exterior.png', alt: 'Modern Building Exterior', width: 800, height: 600 },
    { src: '/images/building/Architectural Structure.jpg', alt: 'Architectural Structure', width: 800, height: 600 },
    { src: '/images/building/Construction Site.jpg', alt: 'Construction Site View', width: 800, height: 600 },
    { src: '/images/building/Commercial Building.png', alt: 'Commercial Building', width: 800, height: 600 },
    { src: '/images/building/Residential Project.jpg', alt: 'Residential Project', width: 800, height: 600 },
    { src: '/images/building/Skyscraper Construction.jpg', alt: 'Skyscraper Construction', width: 800, height: 600 },
  ];
  // Duplicate images for a seamless infinite scroll effect
  const duplicatedInteriorImages = [...interiorImages, ...interiorImages];
  const duplicatedBuildingImages = [...buildingImages, ...buildingImages];

  const interiorScrollRef = useRef(null);
  const buildingScrollRef = useRef(null);

  // Automatic Infinite Scrolling Effect
  useEffect(() => {
    const scrollSpeed = 0.5; // Pixels per interval (can be adjusted for faster/slower scroll)
    const scrollInterval = 16; // Milliseconds per step (approx. 60 FPS)

    const autoScroll = (ref, originalImagesCount) => {
      if (ref.current) {
        const { scrollWidth, clientWidth, scrollLeft } = ref.current;

        // Calculate the total width of one full set of original images
        let originalSetWidth = 0;
        const children = Array.from(ref.current.children);
        for (let i = 0; i < originalImagesCount && i < children.length; i++) {
            originalSetWidth += children[i].offsetWidth +
                                parseFloat(getComputedStyle(children[i]).marginRight) +
                                parseFloat(getComputedStyle(children[i]).marginLeft);
        }

        // If we scrolled past the end of the original set (i.e., into the duplicated set),
        // instantly jump back to the beginning of the original set.
        if (scrollLeft >= originalSetWidth) {
            ref.current.scrollLeft = 0; // Instant jump back to the beginning
        } else {
            ref.current.scrollLeft += scrollSpeed;
        }
      }
    };

    const interiorId = setInterval(() => autoScroll(interiorScrollRef, interiorImages.length), scrollInterval);
    const buildingId = setInterval(() => autoScroll(buildingScrollRef, buildingImages.length), scrollInterval);

    // Clear intervals on component unmount to prevent memory leaks
    return () => {
      clearInterval(interiorId);
      clearInterval(buildingId);
    };
  }, [interiorImages.length, buildingImages.length]); // Dependencies to re-run if image counts change

  return (
    <section className="py-5 categories-section" id="categories-section">
      <Container>
        {/* Interior Design Category Section */}
        <div className="category-block mb-5">
          <div className="decorated-heading mb-4">
            <span className="decoration-line">...</span>
            <span className="decoration-bracket">{/* Corrected bracket content */}</span>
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
              Interior Design
            </h2>
            <span className="decoration-bracket">{/* Corrected bracket content */}</span>
            <span className="decoration-line">...</span>
          </div>
          <p className="lead text-center mb-4" style={{ fontFamily: 'Roboto, sans-serif', color: '#555', maxWidth: '800px', margin: '0 auto 2rem auto' }}>
            Transforming indoor spaces into personalized sanctuaries of elegance and functionality. Our interior designs blend aesthetic appeal with practical living.
          </p>

          <div className="image-scroll-container" ref={interiorScrollRef}>
            {duplicatedInteriorImages.map((image, idx) => ( // Use duplicated array for rendering
              <div key={idx} className="overlapping-image-wrapper">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="category-image"
                  quality={80} // Adjust image quality for better performance vs. fidelity
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/interior" passHref>
              {/* Added glow-button class here */}
              <Button variant="outline-dark" className="category-view-btn glow-button">
                View All Interior Projects
              </Button>
            </Link>
          </div>
        </div>

        {/* Building Structures Category Section */}
        <div className="category-block mt-5">
          <div className="decorated-heading mb-4">
            <span className="decoration-line">...</span>
            <span className="decoration-bracket">{/* Corrected bracket content */}</span>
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
              Building Structures
            </h2>
            <span className="decoration-bracket">{/* Corrected bracket content */}</span>
            <span className="decoration-line">...</span>
          </div>
          <p className="lead text-center mb-4" style={{ fontFamily: 'Roboto, sans-serif', color: '#555', maxWidth: '800px', margin: '0 auto 2rem auto' }}>
            Crafting robust and aesthetic building structures from concept to completion. We build foundations for your future with precision and innovation.
          </p>

          <div className="image-scroll-container" ref={buildingScrollRef}>
            {duplicatedBuildingImages.map((image, idx) => ( // Use duplicated array for rendering
              <div key={idx} className="overlapping-image-wrapper">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="category-image"
                  quality={80}
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/buildings" passHref>
              <Button variant="outline-dark" className="category-view-btn">
                View All Building Projects
              </Button>
            </Link>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .categories-section {
          background-color: #f8f8f8;
          padding: 80px 0;
        }

        .category-block {
          background-image: linear-gradient(to bottom right, #fffaf0, #f0f0f0);
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid #e0e0e0;
        }

        /* --- Heading Decoration (consistent with AboutSection) --- */
        .decorated-heading {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          position: relative;
        }

        .decoration-line {
          font-family: 'Cinzel', serif;
          color: '#8B4513';
          font-size: 2rem;
          line-height: 1;
          margin: 0 10px;
        }

        .decoration-bracket {
          font-family: 'Cinzel', serif;
          color: '#8B4513';
          font-size: 3.5rem;
          line-height: 1;
          position: relative;
          top: -2px;
        }

        h2 {
            position: relative;
            z-index: 1;
        }

        /* Shine effect for category headings */
        h2::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
            transform: skewX(-30deg);
            animation: shine 6s infinite;
            z-index: 2;
        }

        @keyframes shine {
          0% { left: -100%; }
          50% { left: 100%; }
          100% { left: -100%; }
        }

        /* --- Image Scrolling & Overlapping Styles --- */
        .image-scroll-container {
          display: flex;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 15px;
          margin-bottom: 20px;
          box-shadow: inset 0 -5px 10px rgba(0,0,0,0.05);
          border-radius: 8px;
          padding-top: 10px;
        }

        /* Apply these styles specifically to the building image wrappers */
        .category-block:last-child .overlapping-image-wrapper {
          flex-shrink: 0;
          position: relative;
          /* Slightly wider aspect ratio */
          width: 480px; /* Increased width */
          height: 270px; /* Slightly reduced height to maintain overlap visually */
          margin-right: -100px; /* Adjust overlap for new width */
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 2px solid #fff;
          margin-left: 25px;
        }

        /* General styles for all overlapping image wrappers (including interior) */
        .overlapping-image-wrapper {
          flex-shrink: 0;
          position: relative;
          width: 450px;
          height: 300px;
          margin-right: -90px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 2px solid #fff;
          margin-left: 25px;
        }

        .category-image {
          width: 100%;
          height: 100%;
          object-fit: cover; /* IMPORTANT: For best results with 'cover', ensure your actual image files are pre-cropped to match the aspect ratio of the 'overlapping-image-wrapper' (e.g., 450x300 for interior, 480x270 for building). */
        }

        .overlapping-image-wrapper:first-child {
            margin-left: 0;
        }

        .overlapping-image-wrapper:last-child {
          margin-right: 0;
        }

        .overlapping-image-wrapper:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          z-index: 10;
        }

        .image-scroll-container::-webkit-scrollbar {
          height: 0px;
        }

        .image-scroll-container::-webkit-scrollbar-track {
          background: transparent;
        }

        .image-scroll-container::-webkit-scrollbar-thumb {
          background: transparent;
        }

        /* === BUTTON GLOW STYLES === */
        /* Increased specificity by nesting within .categories-section */
        .categories-section .category-view-btn.glow-button {
          position: relative;
          z-index: 1;
          animation: glow 1.5s infinite alternate; /* Apply the glow animation */
          box-shadow: 0 0 5px rgba(139, 69, 19, 0.4); /* Initial subtle shadow */
          /* Base button styles to ensure consistency and override Bootstrap defaults */
          font-size: 1.1rem;
          padding: 10px 50px; /* MODIFIED: Increased horizontal padding */
          border-radius: 50px;
          border: 2px solid #8B4513;
          color: #8B4513;
          transition: all 0.3s ease-in-out;
          background-color: transparent; /* Ensure background is transparent to see the glow better */
        }

        .categories-section .category-view-btn.glow-button:hover {
          background-color: #8B4513; /* Background on hover */
          color: #fff; /* White text on hover */
          box-shadow: 0 0 25px rgba(139, 69, 19, 0.9); /* Enhanced shadow on hover */
        }

        @keyframes glow {
          0% {
            box-shadow: 0 0 5px rgba(139, 69, 19, 0.4); /* Less intense glow at start */
          }
          100% {
            box-shadow: 0 0 20px rgba(139, 69, 19, 0.8), /* More intense glow */
                                0 0 30px rgba(139, 69, 19, 0.6); /* Even wider, softer glow */
          }
        }
        /* === END BUTTON GLOW STYLES === */


        /* Responsive adjustments */
        @media (max-width: 992px) {
          h2 { font-size: 2.8rem !important; }
          .decorated-heading { margin-bottom: 30px !important; }
          .decoration-line, .decoration-bracket {
            font-size: 2.5rem !important;
          }
          .category-block {
            padding: 30px;
          }
          .overlapping-image-wrapper {
            width: 350px;
            height: 230px;
            margin-right: -70px;
          }
           .category-block:last-child .overlapping-image-wrapper { /* Adjust for buildings on smaller screens */
             width: 380px;
             height: 210px;
             margin-right: -80px;
           }
        }
        @media (max-width: 768px) {
          h2 { font-size: 2.2rem !important; }
          .decorated-heading { margin-bottom: 25px !important; }
          .decoration-line {
            font-size: 1.5rem !important;
            margin: 0 5px;
          }
          .decoration-bracket {
            font-size: 2.5rem !important;
          }
          .category-block {
            padding: 20px;
          }
          .overlapping-image-wrapper {
            width: 280px;
            height: 180px;
            margin-right: -60px;
          }
          .category-block:last-child .overlapping-image-wrapper { /* Adjust for buildings on smaller screens */
              width: 300px;
              height: 170px;
              margin-right: -70px;
          }
          /* This specific button */
          .categories-section .category-view-btn {
            font-size: 1rem;
            padding: 8px 35px; /* MODIFIED: Increased horizontal padding for mobile */
          }
        }
        @media (max-width: 576px) {
          h2 { font-size: 1.8rem !important; }
          .decorated-heading { margin-bottom: 20px !important; }
          .decoration-line { font-size: 1.2rem !important; }
          .decoration-bracket { font-size: 2rem !important; }
          .category-block {
            padding: 15px;
          }
          .overlapping-image-wrapper {
            width: 220px;
            height: 150px;
            margin-right: -50px;
          }
          .category-block:last-child .overlapping-image-wrapper { /* Adjust for buildings on smaller screens */
              width: 240px;
              height: 135px;
              margin-right: -60px;
          }
        }
      `}</style>
    </section>
  );
}