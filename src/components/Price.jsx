import React from 'react';
import product from '../product';

export default function Price() {
  return <div className="product-price">Price: <strong>{product.price}</strong></div>;
}
