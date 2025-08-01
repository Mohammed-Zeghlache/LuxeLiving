import './Shop2.css';
import Rec4 from '../../../images/Rec4.png';
import Rec5 from '../../../images/Rec5.png';
import Rec6 from '../../../images/Rec6.png';
import{ useNavigate } from 'react-router-dom';

const Shop2 = () => {
  const navigate = useNavigate();
  const goToDisc13 = () => navigate("/disc13");
  const goToDisc14 = () => navigate("/disc14");
  const goToDisc15 = () => navigate("/disc15");



  return (
    <div className="container-shop2">
      <div className="img-card">
        <img src={Rec4} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$67.00</p>
        <button className="discover-btn" onClick={goToDisc13}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec5} alt="Bed" />
        <h3>Bed</h3>
        <p>$57.00</p>
        <button className="discover-btn" onClick={goToDisc14}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec6} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$72.00</p>
        <button className="discover-btn" onClick={goToDisc15}>Discover</button>
      </div>
    </div>
  );
};

export default Shop2;
