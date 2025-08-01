import React from "react";
import './Blog1.css';
import BReac1 from '../../../images/BReac1.png';
import BReac2 from '../../../images/BReac2.png';
import BReac3 from '../../../images/BReac3.png';

const Blog1 = () => {
    return (
        <div className="blog1-container">
            <img src={BReac1} alt="Main Blog Visual" />
            <div className="blog-meta">
                <p>Sep 26, 2022</p>
                <p>Newest, sofa and chair, wooden</p>
                <p>By Soroush Norozy</p>
            </div>
            <h1>New modern sofa is here</h1>
            <p className="description">
                We care about your comfort and style. Discover furniture that fits your home and personality.<br />
                Designed with care to bring elegance and function to every corner of your home.<br />
                Crafted for lasting comfort and timeless design.
            </p>
            <div className="img2-3">
                <img src={BReac3} alt="Furniture Detail 1" />
                <img className="imgimg2" src={BReac2} alt="Furniture Detail 2" />
            </div>
        </div>
    );
};

export default Blog1;
