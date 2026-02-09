import Header from "../components/Header";
import ProductList from "../components/ProductList";

export default function Home() {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <h3 className="text-center mb-4">Welcome to ShoppyGlobe</h3>
        <ProductList />
      </div>
    </>
  );
}
