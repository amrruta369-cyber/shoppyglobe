import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(state => state.cart);

  return (
    <>
      {items.map(item => <CartItem key={item.id} item={item} />)}
      <Link to="/checkout">Checkout</Link>
    </>
  );
}
