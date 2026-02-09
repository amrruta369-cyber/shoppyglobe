import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p className="text-center mt-4">Loading...</p>;

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h3>{product.title}</h3>
        <img src={product.thumbnail} width="250" />
        <p>{product.description}</p>
        <p><b>₹{product.price}</b></p>
      </div>
    </>
  );
}
