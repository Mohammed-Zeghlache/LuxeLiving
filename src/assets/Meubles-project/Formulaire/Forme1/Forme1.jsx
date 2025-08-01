import { useState, useEffect } from 'react';
import './Forme1.css';
import { useNavigate } from 'react-router-dom';

const Forme1 = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [productCount, setProductCount] = useState(1);
  const [products, setProducts] = useState([{ code: '', quantity: 1 }]);
  const [totalPrice, setTotalPrice] = useState(0);

  const priceList = {
    924: 54,
    274: 60,
    237: 65,
    239: 71,
    241: 50,
    233: 270,
    254: 210,
    264: 257,
    365: 195,
    326: 70,
    376: 50,
    412: 63,
    411: 67,
    576: 57,
    812: 72,
    912: 98,
    982: 160,
    556: 52,
    156: 70,
    756: 95,
  };

  useEffect(() => {
    let total = 0;
    products.forEach((p) => {
      const unitPrice = priceList[p.code.trim().toUpperCase()] || 0;
      total += unitPrice * p.quantity;
    });
    setTotalPrice(total);
  }, [products]);

  const handleProductCountChange = (e) => {
    const count = Math.max(1, parseInt(e.target.value) || 1);
    setProductCount(count);
    setProducts((prev) => {
      const updated = [...prev];
      while (updated.length < count) updated.push({ code: '', quantity: 1 });
      return updated.slice(0, count);
    });
  };

  const handleProductChange = (index, field, value) => {
    const updated = [...products];
    if (field === 'quantity') {
      updated[index][field] = Math.max(1, parseInt(value) || 1);
    } else {
      updated[index][field] = value;
    }
    setProducts(updated);
  };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     for (const product of products) {
//       const orderData = {
//         name: name.trim(),
//         phone: phone.trim(),
//         email: email.trim(),
//         address: address.trim(),
//         numberofProducts: productCount,
//         productCode: product.code.trim().toUpperCase(),
//         quantity: product.quantity,
//         TotalPrice:
//           (priceList[product.code.trim().toUpperCase()] || 0) * product.quantity,
//       };

//       const response = await fetch('http://localhost:5001/client', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(orderData),
//       });

//       const result = await response.json();
//       if (!response.ok) throw new Error(result.error || 'Unknown error');
//       console.log('✅ Order submitted:', result);
//     }

//     alert('✅ Your order submitted successfully!');
//   setTimeout(() => {
//   navigate('/');
// }, 1000); 

//   } catch (err) {
//     console.error('❌ Failed to submit order:', err.message);
//   }
// };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !phone || !email || !address || products.length === 0) {
    alert('❌ Please fill all fields and add at least one product');
    return;
  }

  try {
    const cleanedProducts = products.map((product) => ({
      productCode: product.code.trim().toUpperCase(),
      quantity: product.quantity,
    }));

    const totalPrice = cleanedProducts.reduce((acc, p) => {
      const unitPrice = priceList[p.productCode] || 0;
      return acc + unitPrice * p.quantity;
    }, 0);

    const orderData = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      products: cleanedProducts, // Send ALL products as an array
      TotalPrice: totalPrice,
    };

    const response = await fetch('http://localhost:5001/client', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Unknown error');

    alert('✅ Order submitted successfully!');
    setTimeout(() => navigate('/'), 1000);
  } catch (err) {
    console.error('❌ Failed to submit order:', err.message);
    alert(`❌ Failed to submit order`);
  }
};




  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">🛒 Order Form</h2>
        <form onSubmit={handleSubmit} className="form-body">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Shipping Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Number of Products</label>
            <input
              type="number"
              min="1"
              value={productCount}
              onChange={handleProductCountChange}
              required
            />
          </div>

          {products.map((product, index) => (
            <div className="product-row" key={index}>
              <div className="form-group half">
                <label>Product Code #{index + 1}</label>
                <input
                  type="text"
                  value={product.code}
                  onChange={(e) => handleProductChange(index, 'code', e.target.value)}
                  required
                />
              </div>
              <div className="form-group half">
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={product.quantity}
                  onChange={(e) => handleProductChange(index, 'quantity', e.target.value)}
                  required
                />
              </div>
            </div>
          ))}

          <div className="form-group">
            <label>Total Price (USD)</label>
            <input type="text" value={`$${totalPrice}`} disabled className="readonly" />
          </div>
          
          <button type="submit" className="submit-btn">✅ Validate Order</button>
        </form>
      </div>
    </div>
  );
};

export default Forme1;