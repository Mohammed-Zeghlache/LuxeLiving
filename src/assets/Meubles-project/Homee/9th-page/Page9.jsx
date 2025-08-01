import React from "react";
import './Page9.css';
import Desk from '../../../images/Desk.png';
import Tables from '../../../images/Tables.png';
import { useNavigate } from "react-router-dom";



const Page9 = () => {
    const navigate = useNavigate();
    const goToViewMore = () => navigate("/ViewMore");

    return(
        <div className="container-page9">
            <div className="img1-p9">
                <img src={Desk} />
                <p>29 sept 2024/ by soroush norozy</p>
                <h3>Your office should have only </h3>
                <h3>natural materials</h3>
                <button className="btn1-p9" type="button" onClick={goToViewMore}>View more →</button>
            </div>
              <div className="img2-p9">
                <img src={Tables}  />
                <p>29 sept 2024/ by soroush norozy</p>
                <h3>Your office should have only </h3>
                <h3>natural materials</h3>
                <button className="btn2-p9" type="button" onClick={goToViewMore}>View more →</button>
            </div>
        </div>
    )
}
export default Page9;