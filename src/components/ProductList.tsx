import { useState } from 'react';
import type { Product as ProductType } from '../types/Product';
import { Product } from './Product';
import { useCurrency } from '../contexts/CurrencyContext';

export const ProductList = () => {
  const { format } = useCurrency();
  const [products] = useState<ProductType[]>([
    {
      name: 'Laptop',
      description: 'High-performance laptop for work and gaming',
      price: 350000,
    },
    {
      name: 'Smartphone',
      description: 'Latest model with excellent camera',
      price: 180000,
    },
    {
      name: 'Wireless Headphones',
      description: 'Noise-cancelling over-ear headphones',
      price: 45000,
    },
    {
      name: 'Smart Watch',
      description: 'Fitness tracker with heart rate monitor',
      price: 75000,
    },
    {
      name: 'Tablet',
      description: '10-inch display, perfect for reading',
      price: 120000,
    },
  ]);

  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="product-list">
      <h2>Our Products</h2>
      <div className="products">
        {products.map((product, index) => (
          <Product key={index} product={product} />
        ))}
      </div>
      <div className="total">
        <h3>Total: {format(totalPrice)}</h3>
      </div>
    </div>
  );
};
