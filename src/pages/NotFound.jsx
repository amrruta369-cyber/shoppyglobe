import { useLocation } from "react-router-dom";

export default function NotFound() {
  const loc = useLocation();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>404 - Page Not Found</h2>
      <p>No page found at: <b>{loc.pathname}</b></p>
    </div>
  );
}
