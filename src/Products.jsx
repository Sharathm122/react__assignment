
import React, { useState } from 'react';
import phoneImg from './images/68591c3db6f8f938da0934e1-mini-smartphone-mini-phone-unlocked.jpg';
import laptopImg from './images/download.jpeg';
import chargerImg from './images/download (1).jpeg';
import headphonesImg from './images/download (2).jpeg';
import keyboardImg from './images/download (3).jpeg';
import mouseImg from './images/download (4).jpeg';
import monitorImg from './images/download (5).jpeg';
import usbImg from './images/download (6).jpeg';
import powerbankImg from './images/download (7).jpeg';
import smartwatchImg from './images/download (8).jpeg';
import { useNavigate } from 'react-router-dom';
import CartIcon from './CartIcon';
import ProductGrid from './ProductGrid';

const PRODUCTS = [
    
  { name: 'Phone', image: phoneImg, id: 1 },
  { name: 'Laptop', image: laptopImg, id: 2 },
  { name: 'Charger', image: chargerImg, id: 3 },
  { name: 'Headphones', image: headphonesImg, id: 4 },
  { name: 'Keyboard', image: keyboardImg, id: 5 },
  { name: 'Mouse', image: mouseImg, id: 6 },
  { name: 'Monitor', image: monitorImg, id: 7 },
  { name: 'USB Cable', image: usbImg, id: 8 },
  { name: 'Power Bank', image: powerbankImg, id: 9 },
  { name: 'Smart Watch', image: smartwatchImg, id: 10 },
];

const Products = () => {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({});
  const navigate = useNavigate();

  const filteredProducts = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleProductClick = (product) => {
    setCart(prev => ({
      ...prev,
      [product.name]: prev[product.name] ? prev[product.name] + 1 : 1
    }));
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div style={{padding:32}}>
      {}
      <CartIcon cartCount={cartCount} />
      {}
      <div style={{position:'absolute',top:32,left:32}}>
        <button onClick={() => navigate('/login')} style={{padding:'8px 18px',fontSize:16,borderRadius:6,border:'1px solid #0d0c0cff',background:'#b09191ff',cursor:'pointer'}}>Logout</button>
      </div>
      {}
      <div style={{marginBottom:32}}>
        <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:60}}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{padding:12,width:320,borderRadius:8,border:'1px solid #0f0c0cff',fontSize:18,boxShadow:'0 1px 4px #eee'}}
          />
        </div>
      </div>
      {/* Products grid */}
      <ProductGrid products={filteredProducts} onProductClick={handleProductClick} />
    </div>
  );
};

export default Products;
