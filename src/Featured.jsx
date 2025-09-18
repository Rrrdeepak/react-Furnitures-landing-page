import React from 'react';
import './Featured.css';

const products = [
  { id: 1, name: 'Lounge Chair', img: 'https://images.unsplash.com/photo-1647180036068-eefe182fadb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8TG91bmdlJTIwQ2hhaXJ8ZW58MHx8MHx8fDA%3D' },
  { id: 2, name: 'Minimal Sofa', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c29mYXxlbnwwfHwwfHx8MA%3D%3D' },
  { id: 3, name: 'Elegant Table', img: 'https://images.unsplash.com/photo-1603298576121-586c2d880e59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZWxlZ2FudCUyMHRhYmxlfGVufDB8fDB8fHww' },
];

const Featured = () => (
  <section className="featured">
    <h2>Featured Collection</h2>
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.img} alt={product.name} />
          <h4>{product.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

export default Featured;