import React from "react";
import './Page3.css';
import img5 from '../../../images/img5.jpg';
import { useNavigate } from "react-router-dom";

const Page3 = () => {
  const navigate = useNavigate();
  const goToViewMore = () => navigate("/ViewMore");


  return (
    <div className="container-page3">
      <div className="left-img-page3">
        <img src={img5} alt="Furniture" />
      </div>
      <div className="right-content-page3">
        <p className="p-page3">We care about your comfort and style. Discover furniture that fits your home and personality</p>
        <p className="p-page3">Designed with care to bring elegance and function to every corner of your home</p>
        <p className="p-page3">Crafted for lasting comfort and timeless design.</p>
        <button className="btn-page-3" type="button" onClick={goToViewMore} >View more →</button>
      </div>
    </div>
  );
};

export default Page3;
