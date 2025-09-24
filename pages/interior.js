// pages/interior.js
import React, { useState } from 'react'; // NEW: Import useState
import { Container, Row, Col, Modal, Button } from 'react-bootstrap'; // NEW: Import Modal and Button
import Head from 'next/head';
import Header from '../components/Header'; // Manually imported Header
import Footer from '../components/Footer'; // Manually imported Footer

// NEW: GalleryModal Component
const GalleryModal = ({ show, onHide, category, images }) => {
  if (!show) return null; // Don't render if not visible

  // Function to determine the URL for the iframe content
  // In a real application, you'd likely have a dedicated gallery page
  // like /gallery/[categoryName] that this iframe would load.
  // For this example, we'll construct a simple HTML string for srcDoc
  // This is a basic example; for a full-featured gallery, a dedicated
  // gallery page (e.g., pages/gallery/[category].js) is recommended.
  const generateIframeContent = (category, images) => {
    let imageHtml = images.map(image => `<img src="${image}" alt="${category} Image" style="max-width: 100%; height: auto; margin-bottom: 10px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.2);" />`).join('');
    
    // Fallback if no specific images are found for the gallery
    if (images.length === 0) {
      imageHtml = `<p style="text-align: center; color: #555;">No gallery images available for ${category} yet. Please check back later!</p>`;
    }

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${category} Gallery</title>
        <style>
          body { font-family: sans-serif; margin: 20px; background-color: #f0f0f0; display: flex; flex-direction: column; align-items: center; }
          h2 { color: #8B4513; margin-bottom: 20px; }
          .gallery-container { display: flex; flex-wrap: wrap; justify-content: center; gap: 15px; padding: 15px; background: #fff; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
          img { width: 250px; height: 180px; object-fit: cover; } /* Fixed size for demo */
        </style>
      </head>
      <body>
        <h2>${category} Gallery</h2>
        <div class="gallery-container">
          ${imageHtml}
        </div>
      </body>
      </html>
    `;
  };


  return (
    <Modal show={show} onHide={onHide} size="xl" centered> {/* Changed size to xl for a larger modal */}
      <Modal.Header closeButton>
        <Modal.Title>{category} Gallery</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ padding: 0 }}> {/* Remove padding for iframe to fill */}
        <iframe
          srcDoc={generateIframeContent(category, images)} // NEW: Using srcDoc for dynamically generated content
          style={{ width: '100%', height: 'calc(100vh - 200px)', border: 'none' }} // Adjust height as needed
          title={`${category} Gallery`}
        ></iframe>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};


export default function InteriorPage() {
  // NEW: State for modal visibility and current category
  const [showGallery, setShowGallery] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('');
  const [currentGalleryImages, setCurrentGalleryImages] = useState([]); // NEW: State for images

  const categories = [
    "Bedroom Designs",
    "Bathroom Designs",
    "Wallpapers & Wall Treatments",
    "Kitchen Models",
    "Flooring Solutions",
    "Furniture Collections",
    "Ceiling Designs",
    "TV Unit Designs",
    "Main Door Designs",
    "Living Room Designs",
    "Cupboard Designs",
    "Wooden Partions Designs"
  ];

  // Function to get the correct image path based on category name
  const getBackgroundImage = (categoryName) => {
    // Standardize category name for URL, e.g., "Bedroom Designs" -> "bedroom"
    let folderName = categoryName.split(' ')[0].toLowerCase();

    // Handle specific cases for folder names that don't directly match the first word
    if (categoryName === "Wallpapers & Wall Treatments") {
      folderName = "wall_papers";
    } else if (categoryName === "Living Room Designs") {
      folderName = "livingroom";
    } else if (categoryName === "TV Unit Designs") {
      folderName = "tvunit";
    } else if (categoryName === "Main Door Designs") {
      folderName = "maindoor";
    } else if (categoryName === "Flooring Solutions") {
      folderName = "flooring"; // Placeholder, ideally this would be 'flooring'
    } else if (categoryName === "Wooden Partions Designs") {
        folderName = "wooden_partions"; // Specific handling for wooden partitions
    }  else if (categoryName === "Furniture Collections") {
      folderName = "furniture"; // Placeholder, ideally this would be 'flooring'
    } 

    let imageName;
    switch (folderName) {
      case "bedroom":
        imageName = 'bedroom_logo.jpg';
        break;
      case "kitchen":
        imageName = 'kitchen_logo.png';
        break;
      case "bathroom":
        imageName = 'bathroom_logo.png';
        break;
      case "ceiling":
        imageName = 'ceiling_logo.png';
        break;
      case "cupboard":
        imageName = 'cupboard_logo.png';
        break;
      case "furniture":
        imageName = 'furniture_logo.png';
        break;
      case "livingroom":
        imageName = 'living_room_10.png';
        break;
      case "maindoor":
        imageName = 'main_door_logo.jpg';
        break;
      case "tvunit":
        imageName = 'tvunit_logo.png';
        break;
      case "wall_papers":
        imageName = 'wall_papers_logo.png';
        break;
      case "wooden_partions": // Added case for wooden partitions
        imageName = 'wooden_partions_logo.png';
        break;
      case "flooring": // Added case for wooden partitions
        imageName = 'flooring_logo.png';
        break;
      default:
        imageName = 'bedroom_logo.jpg';
    }

    return `/images/interior_images/${folderName}/${imageName}`;
  };

  // NEW: Function to get all images for a given category folder
  const getGalleryImages = (categoryName) => {
    let folderName = categoryName.split(' ')[0].toLowerCase();

    if (categoryName === "Wallpapers & Wall Treatments") {
      folderName = "wall_papers";
    } else if (categoryName === "Living Room Designs") {
      folderName = "livingroom";
    } else if (categoryName === "TV Unit Designs") {
      folderName = "tvunit";
    } else if (categoryName === "Main Door Designs") {
      folderName = "maindoor";
    } else if (categoryName === "Flooring Solutions") {
      folderName = "flooring"; // Placeholder for now, as there's no dedicated 'flooring' folder in provided structure
    } else if (categoryName === "Wooden Partions Designs") {
      folderName = "wooden_partions";
    } else if (categoryName === "Furniture Collections") {
      folderName = "furniture";
    }


    // This is a mock-up. In a real Next.js app, you'd
    // dynamically read the contents of the /public/images/interior_images/[folderName]
    // directory. This often requires a backend API or server-side rendering logic
    // to list files, as client-side JavaScript cannot directly access the file system.
    // For this example, we'll hardcode some image lists based on your provided folder structure.

    const imageMap = {
      "bedroom": Array.from({ length: 9 }, (_, i) => `/images/interior_images/bedroom/bedroom_${i + 1}.jpg`), // Assuming bedroom_1.jpg to bedroom_9.jpg
      "bathroom": Array.from({ length: 6 }, (_, i) => `/images/interior_images/bathroom/bathroom_${i + 1}.png`), // Assuming bathroom_1.png to bathroom_6.png
      "kitchen": Array.from({ length: 5 }, (_, i) => `/images/interior_images/kitchen/kitchen_${i + 1}.jpg`), // Assuming kitchen_1.jpg to kitchen_5.jpg
      "ceiling": Array.from({ length: 5 }, (_, i) => `/images/interior_images/ceiling/ceiling_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "cupboard": Array.from({ length: 5 }, (_, i) => `/images/interior_images/cupboard/cupboard_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "furniture":Array.from({ length: 6 }, (_, i) => `/images/interior_images/furniture/furniture_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "livingroom": Array.from({ length: 9 }, (_, i) => `/images/interior_images/livingroom/living_room_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "maindoor":Array.from({ length: 5 }, (_, i) => `/images/interior_images/maindoor/main_door_${i + 1}.jpg`), // Assuming ceiling_1.png to ceiling_3.png
      "tvunit": Array.from({ length: 5 }, (_, i) => `/images/interior_images/tvunit/tvunit_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "wall_papers": Array.from({ length: 5 }, (_, i) => `/images/interior_images/wall_papers/wall_papers_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "wooden_partions":Array.from({ length: 5 }, (_, i) => `/images/interior_images/wooden_partions/wooden_partions_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png
      "flooring":Array.from({ length: 5 }, (_, i) => `/images/interior_images/flooring/flooring_${i + 1}.png`), // Assuming ceiling_1.png to ceiling_3.png

    };

    return imageMap[folderName] || [];
  };

  // NEW: Handle click on category block
  const handleBlockClick = (category) => {
    setCurrentCategory(category);
    setCurrentGalleryImages(getGalleryImages(category));
    setShowGallery(true);
  };

  const handleCloseGallery = () => setShowGallery(false);

  return (
    <> {/* Use Fragment to wrap content */}
      <Head>
        <title>Interior Projects - FZ Interiors & Structures</title>
        <meta name="description" content="Explore our diverse interior design projects by FZ Interiors & Structures." />
        {/*
          IMPORTANT: Ensure global stylesheets (fonts, icons) are in _document.js,
          NOT here, to avoid "Do not add stylesheets using next/head" warning.
          If 'Old Standard TT' and 'Georgia' are not already globally imported, you'll need to add them to _document.js
          or link them here for them to render correctly.
        */}
      </Head>

      <Header /> {/* Manually include Header */}

      <div className="interior-page-section">
        <Container className="my-5 py-5 interior-page-block text-center">
          <div className="decorated-heading mb-4">
            <span className="decoration-line">...</span>
            <span className="decoration-bracket"></span>
            <h1 className="main-page-heading">
              Our Interior Design Projects
            </h1>
            <span className="decoration-bracket"></span>
            <span className="decoration-line">...</span>
          </div>
          <p className="lead page-description-text">
            Transforming spaces into captivating realities. Discover our portfolio of bespoke interior designs tailored to elegance and functionality.
          </p>

          {/* New section for category blocks */}
          <div className="interior-categories-grid mt-5">
            <Row className="justify-content-center">
              {categories.map((category, index) => (
                <Col key={index} xs={12} sm={6} md={6} lg={4} className="mb-4"> {/* Adjusted column sizing for larger blocks */}
                  <div
                    className="category-block"
                    style={{ backgroundImage: `url(${getBackgroundImage(category)})` }} // Dynamically set background image
                    onClick={() => handleBlockClick(category)} // NEW: Add onClick handler
                  >
                    <h4>{category}</h4>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
          {/* End new section */}

        </Container>
      </div>

      <Footer /> {/* Manually include Footer */}

      {/* NEW: Render the GalleryModal component */}
      <GalleryModal
        show={showGallery}
        onHide={handleCloseGallery}
        category={currentCategory}
        images={currentGalleryImages}
      />

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&display=swap');
        /* Import Georgia font - though it's usually a system font, explicitly importing ensures consistency */
        @import url('https://fonts.googleapis.com/css2?family=Georgia&display=swap');


        .interior-page-section {
          background-color: #f8f8f8;
          padding-top: 5px;
          padding-bottom: 80px;
        }
        .interior-page-block {
          background-image: linear-gradient(to bottom right, #fffaf0, #f0f0f0);
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid #e0e0e0;
          max-width: 1000px;
        }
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
        .main-page-heading {
          font-family: 'Cinzel', serif;
          color: #8B4513; /* Saddlebrown color */
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25);
          font-size: 2.2rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          margin: 0 15px;
          position: relative;
          z-index: 1;
        }
        .main-page-heading::before {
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
        .page-description-text {
          font-family: 'Old Standard TT', serif;
          color: #7A3D1E;
          font-weight: 600;
          max-width: 800px;
          margin: 0 auto 2rem auto;
        }

        /* Styles for the new category blocks */
        .interior-categories-grid {
            margin-top: 3rem; /* Add some space above the grid */
        }
        .category-block {
            /* Background image and blur effect are now set dynamically in JSX */
            background-size: cover;
            background-position: center;
            position: relative; /* Needed for pseudo-element overlay */
            overflow: hidden; /* Ensures blur doesn't bleed outside border-radius */

            /* Overlay for blur and content */
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 30px; /* Increased padding for larger block size */
            height: 180px; /* Fixed height for consistent block size, adjust as needed */
            
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            /* Permanent Glow Effect */
            box-shadow:
                0 0 15px rgba(139, 69, 19, 0.6), /* Inner glow */
                0 0 30px 5px rgba(139, 69, 19, 0.4); /* Outer glow */
            
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; /* Added border-color to transition */
            text-align: center;
            cursor: pointer; /* NEW: Indicate clickable */
        }

        .category-block::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-image: inherit; /* Use the same background image as the parent */
            background-size: inherit;
            background-position: inherit;
            filter: blur(1.5px); /* Reduced blur amount from 3px to 1.5px */
            z-index: 0; /* Place behind the content */
        }

        .category-block h4 {
            position: relative; /* Bring text above the blurred background */
            z-index: 1;
            font-family: 'Georgia', serif; /* Changed font to Georgia */
            color: #FFFFFF; /* Changed text color to white for better contrast on blurred image */
            text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7); /* Add text shadow for readability */
            font-size: 1.6rem; /* Increased font size for prominence */
            margin-bottom: 0;
        }

        .category-block:hover {
            transform: translateY(-5px);
            border-color: #8B4513; /* Highlight border on hover */
            /* Slightly enhanced glow on hover, without removing the permanent glow */
            box-shadow:
                0 0 18px rgba(139, 69, 19, 0.7), /* Slightly stronger inner glow on hover */
                0 0 35px 8px rgba(139, 69, 19, 0.5), /* Slightly more intense outer glow on hover */
                0 6px 18px rgba(0, 0, 0, 0.15); /* A bit more pronounced general shadow */
        }

        /* Responsive adjustments for category blocks */
        @media (max-width: 1200px) { /* Larger screens, 3 per row */
            .interior-categories-grid .col-lg-4 {
                flex: 0 0 33.333333%;
                max-width: 33.333333%;
            }
        }
        @media (max-width: 992px) { /* Medium screens, 2 per row */
            .main-page-heading { font-size: 2rem !important; }
            .decorated-heading { margin-bottom: 30px !important; }
            .decoration-line, .decoration-bracket {
                font-size: 2rem !important;
            }
            .interior-page-block {
                padding: 30px;
            }
            .interior-categories-grid .col-md-6 {
                flex: 0 0 50%;
                max-width: 50%;
            }
            .category-block {
                height: 160px; /* Adjusted height for smaller screens */
                padding: 25px;
            }
            .category-block h4 {
                font-size: 1.4rem;
            }
        }
        @media (max-width: 768px) { /* Small screens, 2 per row */
            .main-page-heading { font-size: 1.6rem !important; }
            .decorated-heading { margin-bottom: 25px !important; }
            .decoration-line {
                font-size: 1rem !important;
                margin: 0 5px;
            }
            .decoration-bracket {
                font-size: 1.8rem !important;
            }
            .interior-page-block {
                padding: 20px;
            }
            .interior-categories-grid .col-sm-6 {
                flex: 0 0 50%;
                max-width: 50%;
            }
            .category-block {
                height: 140px; /* Further adjusted height */
                padding: 20px;
            }
            .category-block h4 {
                font-size: 1.2rem;
            }
        }
        @media (max-width: 576px) { /* Extra small screens, 1 per row */
            .main-page-heading { font-size: 1.3rem !important; }
            .decorated-heading { margin-bottom: 20px !important; }
            .decoration-line { font-size: 0.8rem !important; }
            .decoration-bracket { font-size: 1.5rem !important; }
            .interior-page-block {
                padding: 15px;
            }
            .interior-categories-grid .col-xs-12 {
                flex: 0 0 100%;
                max-width: 100%;
            }
            .category-block {
                height: 120px; /* Adjusted height for mobile */
                padding: 15px;
            }
            .category-block h4 {
                font-size: 1rem;
            }
        }
      `}</style>
    </>
  );
}