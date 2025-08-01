import './About1.css';
import { CiShoppingBasket, CiDollar, CiCreditCard1 } from "react-icons/ci";
import { TfiTime } from "react-icons/tfi";
import Abt1 from '../../../images/Abt1.png';

const About1 = () => {
    return (
        <div className="about1-container">
            <div>
                <h1 className='h1-abt1' >About Us</h1>
                <img src={Abt1} alt="About Us" />
            </div>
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
}

export default About1;
