import React from "react";
import './Page2.css'
import img2 from '../../../images/img2.png'; 
import img3 from '../../../images/img3.png'; 
import img4 from '../../../images/img4.png'; 

const Page2 =()=>{

    return (
        <div className="container-page2">
            <h1>PRODUCTS OF THE WEEK</h1>
            <p className="p-page2">We care about your comfort and style. Discover furniture that fits your home and personality </p>
            <p className="p-page2">Designed with care to bring elegance and function to every corner of your home</p>
            <p className="p-page2">Crafted for lasting comfort and timeless design.</p>
            <div className="container-images">
                <div className="page2-img1">
                    <img src={img2} />
                    <p className="p-page2-bold">Chaire</p>
                    <p className="p-page2">$ 170.00</p>
                </div>
                <div className="page2-img2">
                    <img src={img3} />
                    <p className="p-page2-bold">Plot</p>
                    <p className="p-page2">$ 150.00</p>
                </div>
                <div className="page2-img3">
                    <img src={img4} />
                    <p className="p-page2-bold">Lamp</p>
                    <p className="p-page2">$ 222.00</p>
                </div>
            </div>
        </div>
    )
}
export default Page2 ;