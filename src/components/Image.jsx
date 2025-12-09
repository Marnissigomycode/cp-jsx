import React from 'react';
import product from '../product';

export default function ImageCmp() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="product-image"
      style={{ width: '100%', borderRadius: 8 }}
    />
  );
}
