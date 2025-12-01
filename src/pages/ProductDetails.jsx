import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const getProduct = async () => {
    try {
      const res = await axiosClient.get(`/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.log("Error loading product details", err);
    }
  };

  const handleAddToCart = async () => {
    try {
      await axiosClient.post("/cart/add", {
        product: product._id,
        size: "M",
        qty: 1,
      });
      alert("Added to cart!");
    } catch (err) {
      alert("Please login first!");
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (!product) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-5">
      <div className="row">

        <div className="col-md-5">
          <img
            src={product.image}
            className="img-fluid rounded shadow-sm"
            alt={product.name}
          />
        </div>

        <div className="col-md-7">
          <h2 className="fw-bold">{product.name}</h2>
          <p className="text-secondary">{product.description}</p>

          <h3 className="text-success fw-bold my-3">
            ₹{product.price}
          </h3>

          <button className="btn btn-dark btn-lg px-5" onClick={handleAddToCart}>
            🛍 Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
