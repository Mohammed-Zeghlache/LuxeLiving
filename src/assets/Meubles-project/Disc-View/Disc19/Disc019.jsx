import './Disc019.css';
import { useNavigate } from 'react-router-dom';

const Disc019 = () => {
    const navigate = useNavigate();
  const GoToForm = () => setTimeout(() => navigate('/form'), 1000);
  return (
    <div className='container-disc2'>
      <h2 className='title'>3 Tables Code #156</h2>
      <div className='price-section'>
        <p className='old-price'>$87.00</p>
        <p className='new-price'>$70.00</p>
      </div>
      <p className='description'>
        Discover ultimate comfort with our stylish 3 Tables 156. 
        Built for elegance and durability, this piece offers 
        balanced design, premium quality, and a modern aesthetic—perfect for any living space.
      </p>
      <div className='cart-action'>
        <input type='number' min='1' defaultValue='1' className='quantity-input' />
        <button type='button' className='btn-disc2' onClick={GoToForm}>Buy It Now</button>
      </div>
      <div className='product-meta'>
        <p><strong>SKU:</strong> 02</p>
        <p><strong>Category:</strong> Living Room</p>
        <p><strong>Tags:</strong> 3 Wooden Tables</p>
      </div>
      <div className='tabs'>
        <h5>Description</h5>
        <h5>Preview</h5>
        <p>
          This 3 Wooden Tables features a luxurious design with premium materials and sturdy construction. Ideal for modern homes and stylish lounges.
        </p>
      </div>
    </div>
  );
};

export default Disc019;
