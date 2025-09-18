import React from 'react';

const CartIcon = ({ cartCount }) => (
  <div style={{position:'fixed',top:24,right:32,zIndex:1000}}>
    <span style={{fontSize:36,position:'relative',display:'inline-block'}}>
      🛒
      {cartCount > 0 && (
        <span style={{
          position:'absolute',
          top:-10,
          right:-10,
          background:'#ff4136',
          color:'#fff',
          borderRadius:'50%',
          padding:'2px 7px',
          fontSize:15,
          fontWeight:'bold',
          minWidth:20,
          textAlign:'center'
        }}>{cartCount}</span>
      )}
    </span>
  </div>
);

export default CartIcon;
