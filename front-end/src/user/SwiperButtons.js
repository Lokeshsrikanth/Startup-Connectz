import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from 'swiper/modules';
import "./SwiperButtons.css"
const SwiperButtons = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="about-buttons">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        loop={true}
      >
        <SwiperSlide>
          <button className="contact-btn" onClick={() => handleNavigation('/mentorlist')}>
            Mentor List
          </button>
        </SwiperSlide>
        <SwiperSlide>
          <button className="contact-btn" onClick={() => handleNavigation('/startup')}>
            Startup Page
          </button>
        </SwiperSlide>
        <SwiperSlide>
          <button className="contact-btn" onClick={() => handleNavigation('/Investorprofile')}>
            Investor Profile
          </button>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default SwiperButtons;
