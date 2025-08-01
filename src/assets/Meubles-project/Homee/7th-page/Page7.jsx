import React from "react";
import './Page7.css';
import { useNavigate } from "react-router-dom";

const Page7 =()=>{

    const navigate = useNavigate();
    const goToViewMore = () => navigate("/ViewMore");

    return(
        <div className="container-page7">
            <h1 className="h1-p7">order now for an express delivery in 24h !</h1>
            <button className="btn-p7" type="button" onClick={goToViewMore}>View more →</button>
        </div>
    )
}
export default Page7;