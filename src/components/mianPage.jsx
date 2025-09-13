import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, NavLink, useNavigate } from "react-router-dom";
import sectionImg from "../aasets/54a99dd87383176dfcb663cc8b954b79.jpg";


function MainPage() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const handleReadProduct = () => {
    axios.get("http://localhost:7000/read/product").then((res) => {
      setData(res.data);
    });
  };

  useEffect(() => {
    handleReadProduct();
  }, []);

  const getItem = localStorage.getItem("customer");

  // ✅ safer JSON parse
  let customerData = null;
  try {
    customerData = getItem ? JSON.parse(getItem) : null;
  } catch (error) {
    customerData = null;
  }

  const handleLogOut = () => {
    localStorage.clear();
    navigate("/customerLogin"); // ✅ redirect after logout
  };

  // local storage
  const handleStoreData = (data) => {
    const newData = JSON.parse(localStorage.getItem("products")) || [];
    const existId = newData.some((item) => item._id === data._id);
    if (!existId) {
      newData.push(data);
      localStorage.setItem("products", JSON.stringify(newData));
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white shadow-md px-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-700">BookHeaven</div>

          <nav className="space-x-6 hidden md:flex">
            <a href="#" className="text-gray-700 hover:text-blue-700">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-700">
              Categories
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-700">
              Best Sellers
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-700">
              Contact
            </a>
          </nav>

          <div className="flex space-x-3 relative">
            {customerData ? (
              <div className="flex gap-4 items-center">
              <h1 className="font-semibold text-2xl bg-purple-500 px-4 text-white pb-2 rounded-full">
                    {customerData?.data?.customer?.name[0] ||
                    customerData?.customer?.name[0] ||
                    customerData?.name[0] ||
                    "Guest"}
                  </h1>
                <button
                  onClick={handleLogOut}
                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  LogOut
                </button>
              </div>
            ) : (
              <div>
                <Link to="/customerLogin">
                  <button className="px-4 py-2 rounded transition">
                    <i className="fa-solid fa-user"></i> Login
                  </button>
                </Link>
                <NavLink to="/addCustomer">
                  <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                    Register Customer
                  </button>
                </NavLink>
              
              </div>
            )}
              <NavLink to="/cart">
                  <button className="px-4 py-2 rounded hover:text-white hover:bg-yellow-500 transition relative">
                    <i className="fa-solid fa-cart-shopping"></i> Cart
                  </button>
                </NavLink>
          </div>
        </div>
      </header>

      {/* section one */}
      <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Sawir */}
          <div className="w-full rounded-2xl overflow-hidden shadow-md">
            <img
              src={sectionImg}
              alt="BookHeaven"
              className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Qoraal */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ku soo dhawoow BookHeaven
            </h2>
            <p className="text-gray-600 mb-6">
              BookHeaven waa goob e-commerce ah oo kuu sahlaysa inaad si fudud u
              hesho buugaag tayo sare leh. Waxaan kuu keenaynaa buugaag cusub iyo
              kuwa caanka ah, si aad uga hesho aqoonta iyo madadaalada aad
              rabto — dhammaan hal meel.
            </p>
            <button className="px-5 py-2.5 bg-purple-600 text-white rounded-lg shadow hover:bg-indigo-700">
              Dukaamee Hadda
            </button>
          </div>
        </div>
      </section>

      {/* Products */}
      <div>
        <form>
          <input
            className="bg-purple-300 pl-4 h-10 w-60 ml-40 rounded-xl outline-none"
            type="text"
            placeholder="search item "
          />
          <input className="ml-10 my-10" type="radio" name="product" />{" "}
          <span>Laptop</span>
          <input className="ml-10 my-10" type="radio" name="product" />{" "}
          <span>Drink</span>
          <input className="ml-10 my-10" type="radio" name="product" />{" "}
          <span>Mouse</span>
          <input className="ml-10 my-10" type="radio" name="product" />{" "}
          <span>Addidas</span>
          <input className="ml-10 my-10" type="radio" name="product" />{" "}
          <span>Ball</span>
        </form>
      </div>

      <div className="grid grid-cols-3 ml-32 justify-evenly my-10">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-white my-5 rounded-2xl shadow-lg p-5 w-52"
          >
            <img
              src={`http://localhost:7000/allImages/${item.pImage}`}
              alt={item.name}
              className="rounded-xl w-44 h-44 mb-4 hover:scale-105 transition-transform duration-500"
            />
            <div className="flex justify-between">
              <h1 className="text-xl font-bold text-gray-800">{item.name}</h1>
              <p className="text-lg text-gray-600">${item.price}</p>
            </div>
            <div className="flex justify-between mt-5">
              <p
                className={`text-sm text-gray-500 mb-4 ${
                  item.status === "Available"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {item.status}
              </p>
              <button
                onClick={() => handleStoreData(item)}
                disabled={item.status !== "Available"}
                className={`${
                  item.status === "Available"
                    ? "bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    : "bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                }`}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainPage;
