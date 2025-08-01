import React from "react";
import './Page6.css'
import Lamps from '../../../images/Lamps.png'; 
import { useNavigate } from "react-router-dom";

const Page6 =()=>{

    const navigate = useNavigate();
    const goToViewMore = () => navigate("/ViewMore");

    return(
        <div className="container-page6">
            <div className="texts-p6">
                <h1>CONTEMPORARY LAMPS</h1>
           <p>We care about your comfort and style. Discover furniture that fits your home and personality.<br />
           Designed with care to bring elegance and function to every corner of your home.<br />
           Crafted for lasting comfort and timeless design.</p>
                <button type="button" className="btn-page6" onClick={goToViewMore}>View more →</button>
            </div>
            <div>
                <img src={Lamps} />
            </div>
        </div>
    )
}
export default Page6;