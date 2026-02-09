import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="card mb-2 p-2">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h6>{item.title}</h6>
          <p className="mb-0">₹{item.price}</p>
        </div>

        <div>
          <button
            className="btn btn-sm btn-secondary"
            disabled={item.quantity === 1}
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, qty: item.quantity - 1 }))
            }
          >
            -
          </button>

          <span className="mx-2">{item.quantity}</span>

          <button
            className="btn btn-sm btn-secondary"
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, qty: item.quantity + 1 }))
            }
          >
            +
          </button>
        </div>

        <button
          className="btn btn-sm btn-danger"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
