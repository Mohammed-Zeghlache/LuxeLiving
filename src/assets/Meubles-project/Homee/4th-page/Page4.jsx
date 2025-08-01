import React from "react";
import './Page4.css'
import Chairs from '../../../images/Chairs.png'; 
import { useNavigate } from "react-router-dom";

const Page4 =()=>{

    const navigate = useNavigate();
    const goToViewMore = () => navigate("/ViewMore");

    return(
        <div className="container-page4">
            <div className="texts-p4">
                <h1>STYLISH CHAIRS</h1>
           <p>We care about your comfort and style. Discover furniture that fits your home and personality.<br />
           Designed with care to bring elegance and function to every corner of your home.<br />
           Crafted for lasting comfort and timeless design.</p>
                <button type="button" className="btn-page4" onClick={goToViewMore}>View more →</button>
            </div>
            <div>
                <img src={Chairs} />
            </div>
        </div>
    )
}
export default Page4;