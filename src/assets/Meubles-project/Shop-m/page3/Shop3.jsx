import './Shop3.css';
 import Rec1 from '../../../images/Rec1.png';
 import Rec2 from '../../../images/Rec2.png';
 import Rec3 from '../../../images/Rec3.png';
import { useNavigate } from 'react-router-dom';

const Shop3 = () => {
  const navigate = useNavigate();
    const goToDisc10 = () => navigate("/disc10");
    const goToDisc11 = () => navigate("/disc11");
    const goToDisc12 = () => navigate("/disc12");



  return (
    <div className="container-shop3">
      <div className="img-card">
        <img src={Rec1} alt="Modern Sofa" />
        <h3>Sofa + Table</h3>
        <p>$98.00</p>
        <button className="discover-btn" onClick={goToDisc10}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec2} alt="Modern Sofa" />
        <h3>5 Objects</h3>
        <p>$160.00</p>
        <button className="discover-btn" onClick={goToDisc11}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec3} alt="Modern Sofa" />
        <h3>Bed + Lights </h3>
        <p>$195.00</p>
        <button className="discover-btn" onClick={goToDisc12}>Discover</button>
      </div>
    </div>
  );
};

export default Shop3;
