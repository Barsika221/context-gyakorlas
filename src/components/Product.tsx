import type { Product as ProductType } from '../types/Product';
import { useCurrency } from '../contexts/CurrencyContext';

interface ProductProps {
  product: ProductType;
}

export const Product = ({ product }: ProductProps) => {
  const { format } = useCurrency();

  return (
    <div className="product">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="price"><strong>{format(product.price)}</strong></p>
    </div>
  );
};
