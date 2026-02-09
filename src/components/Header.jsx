import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../redux/searchSlice";

export default function Header() {
  const cartItems = useSelector(state => state.cart);
  const search = useSelector(state => state.search);
  const dispatch = useDispatch();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3 shadow">
      
      {/* Logo */}
      <Link className="navbar-brand fw-bold fs-4" to="/">
        ShoppyGlobe
      </Link>

      {/* Search Bar */}
      <div className="mx-auto" style={{ width: "40%" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
      </div>

      {/* Cart */}
      <Link to="/cart" className="btn btn-outline-light ms-3">
        🛒 Cart ({cartItems.length})
      </Link>

    </nav>
  );
}
