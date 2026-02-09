import useFetchProducts from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";
import { useSelector } from "react-redux";

export default function ProductList() {
  const { products, error } = useFetchProducts();
  const search = useSelector(state => state.search);

  if (error) return <p className="text-center">{error}</p>;

  return (
    <div className="row">
      {products
        .filter(p =>
          p.title.toLowerCase().includes(search.toLowerCase())
        )
        .map(p => (
          <div className="col-md-3 mb-4" key={p.id}>
            <ProductItem product={p} />
          </div>
        ))}
    </div>
  );
}
