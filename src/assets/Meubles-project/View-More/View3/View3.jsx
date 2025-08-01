import './View3.css';
import Table from '../../../images/Table.png'; 
import Chairs from '../../../images/Chairs.png';
import Lamps from '../../../images/Lamps.png';
import meuble2 from '../../../images/meuble2.jpg';
import meuble3 from '../../../images/meuble3.jpg';
import { useNavigate } from 'react-router-dom';



const View3 = () => {
  const navigate = useNavigate();
  const goToDisc1 = () => navigate("/disc1");
  const goToDisc2 = () => navigate("/disc2");
  const goToDisc3 = () => navigate("/disc3");
  const goToDisc19 = () => navigate("/disc19");
  const goToDisc18 = () => navigate("/disc18");

  return (
    <div className="container-shop1">
      <div className="img-card">
        <img src={Table} alt="3 Tables" />
        <h3>3 Tables</h3>
        <p>$70.00</p>
        <button className="discover-btn" onClick={goToDisc19}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Chairs} alt="Chair + Table" />
        <h3>Chair + Table</h3>
        <p>$52.00</p>
        <button className="discover-btn" onClick={goToDisc18}>Discover</button>
      </div>

      <div className="img-card">
        <img src={Lamps} alt="Lamp + Plant" />
        <h3>Lamp + Plant</h3>
        <p>$54.00</p>
        <button className="discover-btn" onClick={goToDisc1}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble2} alt="Drawer" />
        <h3>Drawer</h3>
        <p>$60.00</p>
        <button className="discover-btn" onClick={goToDisc2}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble3} alt="Drawer with light" />
        <h3>Drawer with light</h3>
        <p>$65.00</p>
        <button className="discover-btn" onClick={goToDisc3}>Discover</button>
      </div>

    
      
      
    </div>
  );
};

export default View3;
