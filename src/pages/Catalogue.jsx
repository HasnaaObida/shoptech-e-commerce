import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Catalogue() {
  return (
    <div className="catalogue-grid">
      <div className="title-wrapper">
        <span className="line"></span>
        <h1>Product Catalogue</h1>
        <span className="line"></span>
      </div>

      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
