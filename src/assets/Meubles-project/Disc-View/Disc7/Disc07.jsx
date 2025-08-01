import './Disc07.css';
import { useNavigate } from 'react-router-dom';

const Disc07 = () => {
    const navigate = useNavigate();
    const GoToForm = () => setTimeout(() => navigate('/form'), 1000);
  return (
    <div className='container-disc2'>
      <h2 className='title'>Bed room Code #254</h2>
      <div className='price-section'>
        <p className='old-price'>$247.00</p>
        <p className='new-price'>$210.00</p>
      </div>
      <p className='description'>
        Discover ultimate comfort with our stylish Bed Room 254. 
        Built for elegance and durability, this piece offers 
        balanced design, premium quality, and a modern aesthetic—perfect for any living space.
      </p>
      <div className='cart-action'>
        <input type='number' min='1' defaultValue='1' className='quantity-input' />
        <button type='button' className='btn-disc2' onClick={GoToForm}>Buy It Now</button>
      </div>
      <div className='product-meta'>
        <p><strong>SKU:</strong> 02</p>
        <p><strong>Category:</strong> Bed Room</p>
        <p><strong>Tags:</strong> Bed, Light, Drawer</p>
      </div>
      <div className='tabs'>
        <h5>Description</h5>
        <h5>Preview</h5>
        <p>
          This Bed Room features a luxurious design with premium upholstery and sturdy construction. Ideal for modern homes and stylish lounges.
        </p>
      </div>
    </div>
  );
};

export default Disc07;
