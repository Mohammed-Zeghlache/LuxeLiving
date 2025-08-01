import './View2.css';
import Rec5 from '../../../images/Rec5.png';
import Rec6 from '../../../images/Rec6.png';
import Rec7 from '../../../images/Rec7.png';
import Rec8 from '../../../images/Rec8.png';
import meuble4 from '../../../images/meuble4.jpg';
import { useNavigate } from 'react-router-dom';

const View2 = () => {
  const navigate = useNavigate();
  const goToDisc14 = () => navigate("/disc14");
  const goToDisc15 = () => navigate("/disc15");
  const goToDisc16 = () => navigate("/disc16");
  const goToDisc17 = () => navigate("/disc17");
  const goToDisc4 = () => navigate("/disc4");

  return (
    <div className="container-shop1">
      <div className="img-card">
        <img src={Rec5} alt="Bed" />
        <h3>Bed</h3>
        <p>$57.00</p>
        <button className="discover-btn" onClick={goToDisc14}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec6} alt=" Sofa" />
        <h3> Sofa</h3>
        <p>$72.00</p>
        <button className="discover-btn" onClick={goToDisc15}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Rec7} alt="Sofa + Table" />
        <h3>Sofa + Table</h3>
        <p>$98.00</p>
        <button className="discover-btn" onClick={goToDisc16}>Discover</button>
      </div>

        <div className="img-card">
        <img src={Rec8} alt="5 objects" />
        <h3>5 objects</h3>
        <p>$160.00</p>
        <button className="discover-btn" onClick={goToDisc17}>Discover</button>
      </div>

      <div className="img-card">
         <img src={meuble4} alt="Table" />
         <h3> Wooden Table</h3>
         <p>$71.00</p>
         <button className="discover-btn" onClick={goToDisc4}>Discover</button>
      </div>
      
    </div>
  );
};

export default View2;
