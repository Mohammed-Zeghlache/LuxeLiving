import React from "react";
import './Page5.css'
import Table from '../../../images/Table.png'; 
import { useNavigate } from "react-router-dom";

const Page5 =()=>{

    const navigate = useNavigate();
    const goToViewMore = () => navigate("/ViewMore");

    return(
        <div className="container-page5">
            <div className="texts-p5">
                <h1>TABLE</h1>
           <p>We care about your comfort and style. Discover furniture that fits your home and personality.<br />
           Designed with care to bring elegance and function to every corner of your home.<br />
           Crafted for lasting comfort and timeless design.</p>
                <button type="button" className="btn-page5" onClick={goToViewMore}>View more →</button>
            </div>
            <div>
                <img src={Table} />
            </div>
        </div>
    )
}
export default Page5;