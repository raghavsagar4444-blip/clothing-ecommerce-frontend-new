import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosClient.get(
          `/products?search=${search}&category=${category}`
        );
        setProducts(res.data.products || []);
      } catch (err) {
        console.log("Error loading products", err);
      }
    };

    fetchProducts();
  }, [search, category]);

  return (
    <div className="container mt-4">
      <h3 className="mb-4 text-center">🛍 Explore Our Collection</h3>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category */}
      <select
        className="form-control mb-4"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Kids">Kids</option>
        <option value="Jackets">Jackets</option>
        <option value="Jeans">Jeans</option>
      </select>

      <div className="row g-4">
        {products.map((product) => (
          <div key={product._id} className="col-md-3 col-sm-6">
            <div className="card shadow-sm border-0 p-2 rounded-3">
              <Link to={`/product/${product._id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top rounded"
                  style={{ height: "220px", objectFit: "cover" }}
                />
              </Link>

              <div className="mt-2 text-center">
                <h6 className="fw-bold">{product.name}</h6>
                <p className="text-success fw-semibold">₹{product.price}</p>

                <Link to={`/product/${product._id}`}>
                  <button className="btn btn-dark btn-sm w-100 mt-1">
                    View Details ➜
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <h5 className="text-center mt-5">No results found 😕</h5>
        )}
      </div>
    </div>
  );
};

export default Home;
