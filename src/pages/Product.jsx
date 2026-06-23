import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../services/api";
import Rating from "../components/Rating";

function Product() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <h2>Загрузка...</h2>;

  return (
    <div className="product">
      <h2>{product.title}</h2>

      <img
        src={product.image}
        alt={product.title}
      />

      <h3>${product.price}</h3>

      <p>{product.description}</p>

      <Rating value={product.rating.rate} />

      <button onClick={() => navigate(-1)}>
        Назад
      </button>
    </div>
  );
}

export default Product;