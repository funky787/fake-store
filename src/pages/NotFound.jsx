import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>

      <p>Страница не найдена</p>

      <Link to="/products">
        <button>На главную</button>
      </Link>
    </div>
  );
}

export default NotFound;