import React from "react";
import './Page1.css';
import img1 from '../../../images/img1.jpg'; 
import { useNavigate } from "react-router-dom";

const Page1 = () => {
  const navigate = useNavigate();
  const goToViewMore = () => navigate("/ViewMore");

  return (
    <div className="hero-section" style={{ backgroundImage: `url(${img1})` }}>
      <div className="hero-content">
        <h1>ALL FOR YOUR HOME</h1>
        <p>We care about your comfort and style. Discover furniture that fits your home and personality.<br />
           Designed with care to bring elegance and function to every corner of your home.<br />
           Crafted for lasting comfort and timeless design.</p>
        <button className="hero-button" onClick={goToViewMore}>View more →</button>
      </div>
    </div>
  );
};

export default Page1;
