import useFetchProducts from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";
import { useSelector } from "react-redux";

export default function ProductList() {
  const { products, error } = useFetchProducts();
  const search = useSelector(state => state.search);

  if (error) return <p>{error}</p>;

  return products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .map(p => <ProductItem key={p.id} product={p} />);
}
