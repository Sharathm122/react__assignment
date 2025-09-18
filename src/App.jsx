
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Products from './Products';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

export default App;
