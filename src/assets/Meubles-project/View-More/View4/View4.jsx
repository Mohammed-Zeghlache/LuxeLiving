import './View4.css';
import Rec1 from '../../../images/Rec1.png';
import Rec2 from '../../../images/Rec2.png';
import Rec3 from '../../../images/Rec3.png';
import Rec4 from '../../../images/Rec4.png';
import meuble5 from '../../../images/meuble5.jpg';
import { useNavigate } from 'react-router-dom';

const View4 = () => {
  const navigate = useNavigate();
  const goToDisc10 = () => navigate("/disc10");
  const goToDisc11 = () => navigate("/disc11");
  const goToDisc12 = () => navigate("/disc12");
  const goToDisc13 = () => navigate("/disc13");
  const goToDisc5 = () => navigate("/disc5");



  return (
    <div className="container-shop1">
      <div className="img-card">
        <img src={Rec1} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$70.00</p>
        <button className="discover-btn" onClick={goToDisc10}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec2} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$50.00</p>
        <button className="discover-btn" onClick={goToDisc11}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec3} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$63.00</p>
        <button className="discover-btn" onClick={goToDisc12}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec4} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$67.00</p>
        <button className="discover-btn" onClick={goToDisc13}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble5} alt="Table" />
        <h3>Table</h3>
        <p>$50.00</p>
        <button className="discover-btn" onClick={goToDisc5}>Discover</button>
      </div>
      
    </div>
  );
};

export default View4;