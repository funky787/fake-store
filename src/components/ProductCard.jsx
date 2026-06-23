import { Link } from "react-router-dom";
import Rating from "./Rating";

function ProductCard({ product }) {
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <h3>{product.title}</h3>
      </Link>

      <Rating value={product.rating.rate} />
    </div>
  );
}

export default ProductCard;