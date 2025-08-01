import React from "react";
import './Shop5.css';
import { useNavigate } from 'react-router-dom';

const Shop5 = () => {
  const navigate = useNavigate();
  const goToViewMore = () => navigate("/ViewMore");

  return (
    <div className="container-sh5">
      <button className="page-btn active">1</button>
      <button className="page-btn">2</button>
      <button className="page-btn">3</button>
      <button className="page-btn">4</button>
      <button className="page-btn">5</button>
      <button className="view-all-btn" onClick={goToViewMore}>View All</button>
    </div>
  );
};

export default Shop5;
