import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const placeOrder = () => {
    alert("Order placed");
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h4>Checkout</h4>
        <input className="form-control mb-2" placeholder="Name" />
        <input className="form-control mb-2" placeholder="Address" />
        <input className="form-control mb-2" placeholder="Mobile" />
        <button className="btn btn-success" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </>
  );
}
