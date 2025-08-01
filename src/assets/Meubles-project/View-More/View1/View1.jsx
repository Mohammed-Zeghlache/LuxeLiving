import './View1.css';
import meuble6 from '../../../images/meuble6.jpg'; 
import meuble7 from '../../../images/meuble7.jpg';
import meuble8 from '../../../images/meuble8.jpg';
import meuble9 from '../../../images/meuble9.jpg';
import meuble10 from '../../../images/meuble10.jpg';
import { useNavigate } from 'react-router-dom';



const View1 = () => {

  const navigate = useNavigate();
  const goToDisc6 = () => navigate("/disc6");
  const goToDisc7 = () => navigate("/disc7");
  const goToDisc8 = () => navigate("/disc8");
  const goToDisc9 = () => navigate("/disc9");
  const goToDisc20 = () => navigate("/disc20");

  return (
    <div className="container-shop1">
      <div className="img-card">
        <img src={meuble6} alt="4 Objects" />
        <h3>4 Objects</h3>
        <p>$270.00</p>
        <button className="discover-btn" onClick={goToDisc6}>Discover</button>
      </div>



      <div className="img-card">
        <img src={meuble7} alt="3 Objects" />
        <h3>3 Objects</h3>
        <p>$210.00</p>
        <button className="discover-btn" onClick={goToDisc7}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble8} alt="5 Objects" />
        <h3>5 Objects</h3>
        <p>$257.00</p>
        <button className="discover-btn" onClick={goToDisc8}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble9 } alt="Bed + Lights" />
        <h3>Bed + Lights</h3>
        <p>$195.00</p>
        <button className="discover-btn" onClick={goToDisc9}>Discover</button>
      </div>

      <div className="img-card">
        <img src={meuble10} alt="Wooden Table" />
        <h3>Wooden Table</h3>
        <p>$95.00</p>
        <button className="discover-btn" onClick={goToDisc20}>Discover</button>
      </div>

    
      
      
    </div>
  );
};

export default View1;
