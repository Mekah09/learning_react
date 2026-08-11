import NavBar from "../components/NavBar";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(response => response.json())
      .then(data => setProduct(data.products));
  }, [id]);

  const findProduct = product.find((e) => e.id === Number(id));


  return (
    <>
      <NavBar />
      <h1>Showing Data that belong to ID {id}</h1>
      <p>Title: {findProduct?.title}</p>
      <p>Description: {findProduct?.description}</p>
    </>
  )
}

export default ProductDetails;