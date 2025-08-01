import React from "react";
import './Page8.css';
import { TfiTime } from "react-icons/tfi";
import { CiShoppingBasket, CiDollar, CiCreditCard1 } from "react-icons/ci";

const Page8 = () => {
  return (
    <div className="container-page8">
      <div className="icon-container">
        <div className="icon-box">
          <TfiTime className="icon" />
          <h1>Shop online</h1>
          <p>Shop from the comfort of your home</p>
        </div>
        <div className="icon-box">
          <CiShoppingBasket className="icon" />
          <h1>Free shipping</h1>
          <p>Enjoy free shipping on all orders</p>
        </div>
        <div className="icon-box">
          <CiCreditCard1 className="icon" />
          <h1>Return policy</h1>
          <p>Easy returns within 30 days</p>
        </div>
        <div className="icon-box">
          <CiDollar className="icon" />
          <h1>Payment</h1>
          <p>Secure payment options available</p>
        </div>
      </div>
    </div>
  );
};

export default Page8;
