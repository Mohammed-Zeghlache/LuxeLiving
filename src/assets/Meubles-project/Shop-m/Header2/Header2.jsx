import React from "react";
import './Header2.css'
import { CiSearch } from "react-icons/ci";
import { CiShoppingBasket } from "react-icons/ci";
import { CiMenuBurger } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const Header2 =()=>{
    const navigate = useNavigate();
    const goToHome = () => navigate("/");
    const goToAbout = () => navigate("/About-Us");
    const goToBlog = () => navigate("/Blog");
    const goToShop = () => navigate("/Shop");
    const goToProducts = () => navigate("/My-Products");

    

    return(

        <div className="conatainer-page1">
            <h3>Soudemy</h3>
            <div className="btn-header">
              <button type="button" onClick={goToHome}>Home</button>
               <button type="button" onClick={goToShop} style={{backgroundColor: '#e67e22', color: '#fff', boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)' }}>
                Shop</button>
               <button type="button" onClick={goToAbout}>About Us</button>
               <button type="button" onClick={goToBlog}>Blog</button>
            </div>
            <div className="cont-par">



                {/* <button type="button" ><CiSearch /></button> */}

                
<form class="input-container" action="/search" method="GET">
  <input 
    type="text" 
    name="query" 
    class="input always-visible" 
    placeholder="Search something..." 
    required 
  />
  <button type="submit" class="icon-button" aria-label="Search">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12zm7-0.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0zM11.5 7a4.5 4.5 0 100 9c.88 0 1.7-.25 2.39-.69l1.4 1.4a1 1 0 001.42-1.42l-1.4-1.4A4.5 4.5 0 0011.5 7z"/>
    </svg>
  </button>
</form>




                <button type="button" onClick={goToProducts} ><CiShoppingBasket /></button>
                <button type="button" ><CiMenuBurger /></button>

            </div>
        </div>
    )
}
export default Header2;