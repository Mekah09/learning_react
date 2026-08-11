// import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
// import { FaShoppingCart } from "react-icons/fa";
import Navbar from "../components/NavBar";
import { NavLink } from "react-router-dom";


function Product() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(response => response.json())
      .then(data => setProduct(data.products));
  }, []);


  return (
    <>
      <Navbar />
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Customers also purchased</h2>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {product.map((item) => (
              <div key={item.id} className="group relative">
                <img
                  alt={item.title}
                  src={item.thumbnail}
                  className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />
                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm text-gray-700">
                      <a>
                        {item.title}
                      </a>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Product {item.id}

                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.price}
                  </p>
                </div>
                <NavLink to={`/productdetails/${item.id}`}
                  style={({ isActive }) => ({
                    color: isActive ? "white" : "white",
                    fontWeight: isActive ? "bold" : "normal"
                  })}
                >
                  <button className="bg-black text-white px-4 py-2 rounded-md w-full mt-4 hover:bg-gray-800">

                    Add to Cart
                  </button>
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Product