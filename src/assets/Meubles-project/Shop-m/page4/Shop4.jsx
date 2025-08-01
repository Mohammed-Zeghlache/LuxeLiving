import React from "react";
import './Shop4.css';

const Shop4 = () => {
  return (
    <div className="filter-sidebar">
      <div className="filter-group">
        <h3>Category</h3>
        <ul>
          <li>Ceiling (25)</li>
          <li>Floor (25)</li>
          <li>Led (25)</li>
          <li>Modern (25)</li>
          <li>Wood (25)</li>
        </ul>
      </div>

      <div className="filter-group">
        <h3>Color</h3>
        <ul>
          <li>Black (25)</li>
          <li>Blue (25)</li>
          <li>Red (25)</li>
          <li>Green (25)</li>
          <li>Grey (25)</li>
          <li>Yellow (25)</li>
        </ul>
      </div>

      <div className="filter-group">
        <h3>Price</h3>
        <ul>
          <li>$50 - $120</li>
          <li>$120 - $200</li>
          <li>$200 - $320</li>
          <li>+ $320</li>
        </ul>
      </div>

      {/* <button className="filter-btn">Apply Filters</button> */}
    </div>
  );
};

export default Shop4;
