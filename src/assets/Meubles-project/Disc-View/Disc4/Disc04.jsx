import './Disc04.css';
import { useNavigate } from "react-router-dom";

const Disc04 = () => {
    const navigate = useNavigate();
  const GoToForm = () => setTimeout(() => navigate('/form'), 1000);


  return (
    <div className='container-disc2'>
      <h2 className='title'>Table Code #239</h2>
      <div className='price-section'>
        <p className='old-price'>$113.00</p>
        <p className='new-price'>$71.00</p>
      </div>
      <p className='description'>
        Discover ultimate comfort with our stylish Table 239. 
        Built for elegance and durability, this piece offers 
        balanced design, premium quality, and a modern aesthetic—perfect for any living space.
      </p>
      <div className='cart-action'>
        <input type='number' min='1' defaultValue='1' className='quantity-input' />
        <button type='button' className='btn-disc2' onClick={GoToForm}>Buy It Now</button>
      </div>
      <div className='product-meta'>
        <p><strong>SKU:</strong> 02</p>
        <p><strong>Category:</strong> Table</p>
        <p><strong>Tags:</strong> Wooden Table, Furniture</p>
      </div>
      <div className='tabs'>
        <h5>Description</h5>
        <h5>Preview</h5>
        <p>
          This Table features a luxurious design with premium materials and sturdy construction. Ideal for modern homes and stylish lounges.
        </p>
      </div>
    </div>
  );
};

export default Disc04;
