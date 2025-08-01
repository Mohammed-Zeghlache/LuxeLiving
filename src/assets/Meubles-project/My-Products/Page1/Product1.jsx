import './Product1.css';
import { useLocation } from 'react-router-dom';

const Product1 = () => {
  const location = useLocation();
  const product = location.state?.selectedProduct;

  return (
    <div className='container-product1'>
      {product ? (
        <div className="product-detail">
          <img src={product.image} alt={product.name} className="product-image" />
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p><strong>Price:</strong> {product.price} DA</p>
        </div>
      ) : (
        <p>No product selected.</p>
      )}
    </div>
  );
};

export default Product1;
