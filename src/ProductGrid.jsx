import React from 'react';

const ProductGrid = ({ products, onProductClick }) => (
  <div style={{
    display:'flex',
    flexWrap:'wrap',
    gap:32,
    justifyContent:'center',
    width:'100%',
    margin:'0 auto',
  }}>
    {products.map(product => (
      <div
        key={product.id}
        onClick={() => onProductClick(product)}
        style={{
          cursor:'pointer',
          background:'#fff',
          width:140,
          height:160,
          textAlign:'center',
          display:'flex',
          flexDirection:'column',
          alignItems:'center',
          justifyContent:'center',
          border:'1px solid #e0e0e0',
          borderRadius:16,
          marginBottom:10,
          boxShadow:'none',
          transition:'transform 0.15s',
        }}
        onMouseOver={e => {
          e.currentTarget.style.transform = 'translateY(-6px) scale(1.04)';
        }}
        onMouseOut={e => {
          e.currentTarget.style.transform = 'none';
        }}
      >
        <img src={product.image} alt={product.name} style={{width:72,height:72,objectFit:'contain',marginBottom:12,borderRadius:8,background:'#f7f7f7'}} />
        <div style={{fontWeight:'bold',fontSize:17,color:'#222',marginTop:4}}>{product.name}</div>
      </div>
    ))}
  </div>
);

export default ProductGrid;
