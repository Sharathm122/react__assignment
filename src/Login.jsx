
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loginCredentials from './loginData';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    const found = loginCredentials.find(
      cred => cred.username === username && cred.password === password
    );
    if (found) {
      navigate('/products');
    } else {
      alert('Invalid username or password');
    }
  };

  return (
    <div className="login-container" style={{
      display:'flex',justifyContent:'center',alignItems:'center',height:'100vh',padding:'2vw'
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background:'#fff',
          padding:'2.5vw 2vw',
          borderRadius:12,
        //   boxShadow:'0 2px 16px #bbb',
          minWidth:320,
          maxWidth:400,
          width:'100%',
          margin:'0 auto',
          display:'flex',
          flexDirection:'column',
          alignItems:'center'
        }}
      >
        <h2 style={{marginBottom:24}}>Login</h2>
        <div style={{width:'100%',marginBottom:20}}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{width:'100%',padding:12,marginBottom:12,fontSize:16,borderRadius:6,border:'1px solid #ccc'}}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{width:'100%',padding:12,fontSize:16,borderRadius:6,border:'1px solid #ccc'}}
          />
        </div>
        <button type="submit" style={{width:'100%',padding:12,background:'#007bff',color:'#fff',border:'none',borderRadius:6,fontSize:16,letterSpacing:1}}>Login</button>
      </form>
    </div>
  );
};

export default Login;
