import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function ProductItem({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card h-100">
      <img
        src={product.thumbnail}
        className="card-img-top"
        style={{ height: "180px", objectFit: "cover" }}
        loading="lazy"
      />

      <div className="card-body">
        <h6 className="card-title">{product.title}</h6>
        <p className="text-muted">₹{product.price}</p>

        <button
          className="btn btn-sm btn-primary me-2"
          onClick={() => dispatch(addToCart(product))}
        >
          Add
        </button>

        <Link
          to={`/product/${product.id}`}
          className="btn btn-sm btn-outline-secondary"
        >
          View
        </Link>
      </div>
    </div>
  );
}
