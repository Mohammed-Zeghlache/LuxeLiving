import './Shop1.css';
import Rec7 from '../../../images/Rec7.png';
import Rec8 from '../../../images/Rec8.png';
import meuble9 from '../../../images/meuble9.jpg';
import { useNavigate } from 'react-router-dom';

const Shop1 = () => {
  const navigate = useNavigate();
  const goToDisc9 = () => navigate("/disc9");
  const goToDisc16 = () => navigate("/disc16");
  const goToDisc17 = () => navigate("/disc17");



  return (
    <div className="container-shop1">
      <div className="img-card">
        <img src={meuble9} alt="Modern Sofa" />
        <h3>Bed + Lights</h3>
        <p>$195.00</p>
        <button className="discover-btn" onClick={goToDisc9}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec7} alt="Modern Sofa" />
        <h3>Sofa + Table</h3>
        <p>$98.00</p>
        <button className="discover-btn" onClick={goToDisc16}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec8} alt="Modern Sofa" />
        <h3>Modern Sofa</h3>
        <p>$160.00</p>
        <button className="discover-btn" onClick={goToDisc17}>Discover</button>
      </div>
    </div>
  );
};

export default Shop1;
