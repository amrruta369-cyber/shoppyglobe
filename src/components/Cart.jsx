import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import Header from "./Header";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(state => state.cart);

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h4>Cart</h4>

        {items.length === 0 && <p>Your cart is empty</p>}

        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}

        {items.length > 0 && (
          <Link className="btn btn-success mt-3" to="/checkout">
            Checkout
          </Link>
        )}
      </div>
    </>
  );
}
