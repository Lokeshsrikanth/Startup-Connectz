import React, { useState, useEffect, useRef, useMemo} from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import './homepage.css';
import { FaPlaneArrival } from "react-icons/fa6";
import 'react-slideshow-image/dist/styles.css'; // Import default styles
import { FaRocket, FaHandshake } from 'react-icons/fa'; // Importing React Icons
import { FaCertificate, FaArrowRight } from "react-icons/fa"; // Import advanced icons
import { FaUserFriends, FaPaintBrush, FaVial, FaProjectDiagram } from 'react-icons/fa';
const courseData = [
  { 
    title: 'Discover Innovative Startups', 
    images: [
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734089713/360_F_238405533_yyX4K55OmH2LiM7LQ01ITn6kl0b6J6K8_yhmp9a.jpg', 
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734079810/WhatsApp_Image_2024-12-13_at_12.30.57_PM_rdjqvy.jpg'
    ], 
    description: 'Explore groundbreaking startups and foster meaningful connections with entrepreneurs.', 
    icon: '🔗' 
  },
  { 
    title: 'Guidance and Mentorship',
    images: [
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734093379/best-investment-PowerPoint-template_1_gxkqx4.jpg',
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734090880/Strategies-for-winning-investors-in-Your-Business-01-scaled_fjw9ga.jpg'
    ], 
    description: 'Provide valuable industry insights and strategic direction to help startups grow.', 
    icon: '🎓' 
  },
  { 
    title: 'Explore Investment Avenues',
    images: [
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734090997/startup-company-scaled_me8pvv.jpg',
      'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734093379/best-investment-PowerPoint-template_1_gxkqx4.jpg'
    ], 
    description: 'Find promising startups that align with your vision and investment goals.', 
    icon: '💼' 
  },
];


 
  const Homepage = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [startupImage, setStartupImage] = useState(""); // To dynamically set the startup image
    const [verifiedUsersCount, setVerifiedUsersCount] = useState(0);
    const [totalStartups, setTotalStartups] = useState(0);
    const [connectedStartups, setConnectedStartups] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
    // Auto slideshow effect
    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % courseData[0].images.length);
      }, 3000); // Change image every 3 seconds
      return () => clearInterval(interval);
    }, []);
  

    const targetCount = 120; // Example target count
    useEffect(() => {
      const interval = setInterval(() => {
        if (totalStartups < 500) {
          setTotalStartups(totalStartups + 1);
        }
      }, 10);
      return () => clearInterval(interval);
    }, [totalStartups]);
  
    // Update the connected startups counter
    useEffect(() => {
      const interval = setInterval(() => {
        if (connectedStartups < 22) {
          setConnectedStartups(connectedStartups + 1);
        }
      }, 150); // slower increment for connected startups
      return () => clearInterval(interval);
    }, [connectedStartups]);
  
  
    useEffect(() => {
      // Animation logic to count up to the target count
      const timer = setInterval(() => {
        setVerifiedUsersCount((prevCount) => {
          if (prevCount < targetCount) {
            return prevCount + 1; // Increment count
          } else {
            clearInterval(timer); // Stop once target is reached
            return prevCount;
          }
        });
      }, 10);

    return () => clearInterval(timer); // Clean up the interval on component unmount
  }, []);
  
    const containerVariants = {
      hidden: { opacity: 0, x: "100%" },
      visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
      exit: { opacity: 0, x: "100%", transition: { duration: 0.3 } },
    };
    useEffect(() => {
      // Check if the popup was previously closed
      const popupClosed = localStorage.getItem('popupClosed');
      if (!popupClosed) {
        setIsPopupOpen(true);
      }
    }, []);
  
    const closePopup = () => {
      setIsPopupOpen(false);
      localStorage.setItem('popupClosed', 'true'); // Store popup closed state
    };
    // Simulate fetching startup image or any other data
    useEffect(() => {
      // This could be replaced with an API call to fetch startup data
      setStartupImage("https://th.bing.com/th/id/R.d02d6da26ecb926566f468fd0c63246b?rik=aewVinduurJNnQ&riu=http%3a%2f%2fthumbs.dreamstime.com%2fz%2fnew-arrivals-stock-arrival-concept-words-coming-out-cardboard-box-36130700.jpg&ehk=wCOYowubaFdxEdA4Spj4OLlQ%2bM%2bMEiKo5ZkTDF4IY6A%3d&risl=&pid=ImgRaw&r=0"); // Set an image URL
    }, []); // Only run on component mount
  

    

  // const mainSliderImages = useMemo(() => [
  //   'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734089713/360_F_238405533_yyX4K55OmH2LiM7LQ01ITn6kl0b6J6K8_yhmp9a.jpg', // Main slider images
  //   'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734079810/WhatsApp_Image_2024-12-13_at_12.30.57_PM_rdjqvy.jpg',
  //   'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734093379/best-investment-PowerPoint-template_1_gxkqx4.jpg',
  //   'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734090880/Strategies-for-winning-investors-in-Your-Business-01-scaled_fjw9ga.jpg',
  //   'https://res.cloudinary.com/dmoweu5mh/image/upload/v1734090997/startup-company-scaled_me8pvv.jpg'
  // ], []); // No dependencies, this array will remain the same


  // const [mainSliderIndex, setMainSliderIndex] = useState(0);
  // const [fadeClass, setFadeClass] = useState('');


  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setFadeClass('fade-in');
  //     setTimeout(() => {
  //       setMainSliderIndex((prevIndex) => (prevIndex + 1) % mainSliderImages.length);
  //       setFadeClass('');
  //     }, 500); // Ensure the fade effect completes before changing the image
  //   }, 3000); // Change image every 3 seconds

  //   return () => clearInterval(interval);
  // }, [mainSliderImages.length]);

// Initial states for numbers
const [startup, setStartup] = useState(0);
const [investor, setInvestor] = useState(0);
const [mentor, setMentor] = useState(0);

const [hasAnimated, setHasAnimated] = useState(false); // To track if the animation has run

// Final counts (simulating API data)
const finalInvestors = 60;
const finalStartups = 390;
const finalMentors = 120;

// Ref to target the container
const containerRef = useRef(null);

// Function to animate values
const animateValue = (start, end, duration, setter) => {
  let startTime;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    const value = Math.min(start + (end - start) * (progress / duration), end);
    setter(Math.floor(value));
    if (progress < duration) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
};

// Intersection Observer to trigger the animation when the container comes into view
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        // Start animations
        animateValue(0, finalStartups, 2000, setStartup);
        animateValue(0, finalInvestors, 2000, setInvestor);
        animateValue(0, finalMentors, 2000, setMentor);

        setHasAnimated(true); // Prevent re-triggering the animation
      }
    },
    { threshold: 0.5 } // Trigger when 50% of the container is in view
  );

  if (containerRef.current) {
    observer.observe(containerRef.current);
  }

  return () => {
    if (containerRef.current) {
      observer.unobserve(containerRef.current); // Cleanup observer
    }
  };
}, [hasAnimated, finalStartups, finalInvestors, finalMentors]);

return (
    <div className="home-container">
<div className="containerMM1">
  <div className="contentMM1">
    <h1>
      We Help to Build Your <span className="highlightMM1">Startup Connections</span>.
    </h1>
    <p>
      Startup Connect helps startups, investors, and mentors connect for collaboration, funding, and guidance to drive growth and success. By fostering meaningful partnerships and offering strategic insights, it empowers startups to scale, innovate, and thrive in a competitive market.
    </p>
    <div className="buttonsMM1">
      <button className="get-startedMM1">Get Started</button>
      <button className="our-servicesMM1">Our Services</button>
    </div>
    <div className="statsMM1">
      <div className="statMM1">
        <FaRocket size={40} color="#ff6600" />
        <motion.h2>{totalStartups}</motion.h2>
        <p>Total Startups</p>
      </div>
      <div className="statMM1">
        <FaHandshake size={40} color="#ff6600" />
        <motion.h2>{connectedStartups}</motion.h2>
        <p>Connected Startups</p>
      </div>
    </div>
  </div>
</div>  
    {/* <div className="main-slider-wrapper">
      <div className={`main-slider ${fadeClass}`}>
        <img src={mainSliderImages[mainSliderIndex]} alt="Main Slider" />
      </div>
    </div> */}

<div className="homepage-container-hm22">
      {isPopupOpen && (
        <motion.div
          className="popup-overlay-hm22"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={containerVariants}
          onClick={closePopup}
        >
          <motion.div
            className="popup-container-hm22 advanced-popup-hm22"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <button className="close-button-hm22" onClick={closePopup}>
              &times;
            </button>
            <div className="popup-content-hm22">
              <h2 className="popup-title-hm22">
                <FaPlaneArrival /> New Startup Arrival
              </h2>
              <div className="startup-image-container-hm22">
                {startupImage && <img src={startupImage} alt="New Startup" className="startup-image-hm22" />}
              </div>
              <p className="popup-description-hm22">
                Check out the latest innovative startup to join our platform.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
<div className="about-me-container">
  <div className="process-flow">
    <div className="process-box">
      <FaUserFriends className="process-icon" />
      <h3>Networking </h3>
      <p>Expand your network with entrepreneurs, investors, and mentors.  </p>
    </div>
    <div className="process-box">
      <FaPaintBrush className="process-icon" />
      <h3>Showcase</h3>
      <p>Highlight your business to attract partners and investors.</p>
    </div>
    <div className="process-box">
      <FaVial className="process-icon" />
      <h3>Premium Access</h3>
      <p>Unlock tools and enhanced networking with premium plans. </p>
    </div>
    <div className="process-box">
      <FaProjectDiagram className="process-icon" />
      <h3>Prototyping</h3>
      <p>Creating interactive models to visualize ideas.</p>
    </div>
  </div>
  <div className="about-text">
    <h1><h2>Key</h2> <strong>Initiatives</strong> </h1>
    <p>
      Startup Connect brings entrepreneurs, investors, and mentors together for networking and collaboration.
      Users can create profiles, showcase businesses, and connect based on their needs.
      Premium plans offer exclusive tools and advanced networking options.
    </p>
  </div>
</div>

<div className="services-container">
      <h2 className="services-title">Services We Offer</h2>
      <p className="services-subtitle">
        Explore the diverse services we offer at Startup Connect, tailored to help your startup grow and thrive. 
        Use our platform to connect with investors, mentors, and like-minded startups. Discover opportunities, 
        track your progress, and access resources designed for your business's success. Start your entrepreneurial journey with us today!
      </p>

      <motion.div
        className="services-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {courseData.map((course, index) => (
          <motion.div
            key={`${course.title}-${index}`}
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <motion.img
              src={course.images[currentImageIndex]}
              alt={course.title}
              className="service-image"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            <div className="service-content">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>

    <div className="dpiit-container-1123">
      <motion.div
        className="dpiit-content-1123"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      >
        <div className="dpiit-header-1123">
          <FaCertificate className="dpiit-icon-1123" /> {/* Icon before the title */}
          <h1 className="dpiit-title-1123">Explore Opportunities</h1>
        </div>
        <p className="dpiit-description-1123">
          Verify your DPIIT certification with ease and unlock new possibilities.
        </p>
        
        {/* Display the Count of Verified Users */}
        <motion.div
          className="verified-users-count-1123"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="verified-users-header-1123">Verified Users </h2>
          <p className="verified-users-count-text-1123">
            <strong>{verifiedUsersCount}</strong> users have successfully verified their DPIIT certification.
          </p>
        </motion.div>

        <Link to="/dpiit2">
          <motion.button
            className="dpiit-button-1123"
            whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
          >
            Learn More <FaArrowRight className="button-icon-1123" /> {/* Icon inside the button */}
          </motion.button>
        </Link>
      </motion.div>

    </div>
    <div className="Users" ref={containerRef}>
      <h2>Our Happy Users</h2>
      {/*happy users container */}
    <center>
    <div className="stats-container-BB22">
      <div className="stat-BB22">
        <div className="circle-BB22">
          <span className="value-BB22">{startup}+</span>
        </div>
        <p>Successful <span className="highlight-BB22">Startups</span></p>
      </div>

      <div className="stat-BB22">
        <div className="circle-BB22">
          <span className="value-BB22">{investor}+</span>
        </div>
        <p>Trusted <span className="highlight-BB22">Investors</span></p>
      </div>

      <div className="stat-BB22">
        <div className="circle-BB22">
          <span className="value-BB22">{mentor}+</span>
        </div>
        <p>Experienced <span className="highlight-BB22">Mentors</span></p>
      </div>
    </div>
</center><br></br>

    <center>
      <motion.div 
      className="advanced-search-container"
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h2 className="search-title">Who are you looking for?</h2>

      {/* Stats and Browse Network Section */}
      <div className="x003-user-stats">
        <p>The No. of Users Registered</p>
        <Link to="/SearchComponent" style={{ textDecoration: 'none' }}>
          <motion.button
            className="x003-btn-browse-network"
            whileHover={{ scale: 1.1 }}  // Slightly scale up on hover
            whileTap={{ scale: 0.95 }}   // Slightly scale down when clicked
            transition={{ duration: 0.2 }}  // Duration of the animation
          >
            Browse Network
          </motion.button>
        </Link>
      </div>
    </motion.div>
    </center>
    <motion.div
  className="cta-card"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  <div className="cta-frame">
    <div className="cta-content">
      <h2>Join the Revolution</h2>
      <div className="cta-buttons">
        <Link to="/StartupRegistration">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="cta-button"
          >
            Register as a Startup
          </motion.button>
        </Link>

        <Link to="/InvestorRegistration">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="cta-button"
          >
            Register as an Investor
          </motion.button>
        </Link>

        <Link to="/MentorRegistration">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="cta-button"
          >
            Register as a Mentor
          </motion.button>
        </Link>
      </div>
    </div>
  </div>
</motion.div>

    </div>
    </div>
  );
}
export default Homepage;
