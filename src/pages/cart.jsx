import { useEffect, useState } from "react";
import axios from "axios"



function Cart() {

  const [productsData, setProducts] = useState([])

  useEffect(() => {
    const getData = JSON.parse(localStorage.getItem("products")) || []
    const update = getData.map(item => ({
      ...item, quantity: 1 , maxQuantity: item.quantity
    }))

    setProducts(update)
  }, [])

  const handleDeleteItem = (id) => {
    const removeItem = productsData.filter((item) => item._id !== id)
    localStorage.setItem("products", JSON.stringify(removeItem))

    setProducts(removeItem)
  }

  const TotalPrice = productsData.reduce((sum, item) => sum + (Number(item.price))*Number(item.quantity), 0 )


  const handleIncrement = (id) => {
    setProducts(prd => prd.map(
      item => item._id === id ? {...item, quantity: item.quantity < item.maxQuantity ? item.quantity+1 : item.quantity} : item
    ))
  }

    const handleDencrement = (id) => {
    setProducts(prd => prd.map(
      item => item._id === id ? {...item, quantity: item.quantity > 1 ? item.quantity-1 : item.quantity} : item
    ))
  }

    const getCustomer = localStorage.getItem("customer");

    let customerOrder = "";
    if (getCustomer) {
      try {
        const parsed = JSON.parse(getCustomer);
        customerOrder = parsed?.customer?.name || ""; 
      } catch (err) {
        console.error("Invalid customer JSON:", err);
      }
    }


    

   const handleOrder = () => {
    console.log(productsData)
           axios.post("http://localhost:7000/create/order", {
                customer: customerOrder, // name ka customer
                products: productsData.map(item => ({
                  productId: item._id,
                  quantity: item.quantity
                }))
              })
              .then(() => {
                alert("success order...");
              })
              .catch(err => {
                console.log("Order error:", err.response?.data || err.message);
              });

}



  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md px-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-700">BookHeaven</div>
          <nav className="space-x-6 hidden md:flex">
            <a href="#" className="text-gray-700 hover:text-blue-700">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-700">Categories</a>
            <a href="#" className="text-gray-700 hover:text-blue-700">Best Sellers</a>
            <a href="#" className="text-gray-700 hover:text-blue-700">Contact</a>
          </nav>
          <div className="flex space-x-3 relative">
            <button className="px-4 py-2 rounded transition"><i className="fa-solid fa-user"></i> Login</button>
            <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"> Register Customer</button>
            <button className="px-4 py-2 rounded hover:text-white hover:bg-yellow-500 transition relative"><i className="fa-solid fa-cart-shopping"></i> Cart <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">2</span></button>
          </div>
        </div>
      </header>

      {/* Main Cart Layout */}
      <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cart Items */}
        
        <div className="md:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

          <div className="space-y-6">
            {/* Item 1 */}
            {
              productsData.map((item) => {
                return   <div className="flex  items-center justify-between border-b">
                <div className="flex justify-between items-center border-b pb-4">
                  <div>
                        <img src={`http://localhost:7000/allImages/${item.pImage}`} alt="Book Title"  className="w-24  h-24 object-cover rounded-md" />
                        </div>
                        <div>
                        <div className="flex-1 ml-4">
                          <h2 className="text-lg  font-semibold">{item.name}</h2>
                          <p className="text-sm text-purple-600">{item.desc}</p>
                          <button onClick={() => handleDeleteItem(item._id)} className="text-red-500 text-sm mt-1 hover:underline">Remove</button>
                        </div>
                        </div>
                        
                        <div className="flex items-center pl-20 space-x-2">
                          <button onClick={() => handleDencrement(item._id)} className="px-3 py-1 bg-gray-200 rounded">-</button>
                          <span className="px-3">{item.quantity}</span>
                          <button onClick={() => handleIncrement(item._id)} className="px-3 py-1 bg-gray-200 rounded">+</button>
                        </div>
                        <div className="font-bold text-gray-700 pl-10 pr-20 ">${item.price }||</div>
                       
                        

                      </div>
                       <div>
                        <h1 className="pb-10">Total</h1>
                        <div className="font-bold text-gray-700 pb-20">${item.price * item.quantity}</div>
                        </div>
                      </div>
              })
            }
          

          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <p className="flex justify-between mb-2">
            <span>Items</span>
            <span>3</span>
          </p>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Shipping</label>
            <select className="w-full border rounded px-3 py-2">
              <option>Choose delivery option</option>
              <option>Standard - $10</option>
              <option>Express - $25</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Promo Code</label>
            <div className="flex">
              <input type="text" placeholder="Enter your code" className="flex-1 border rounded-l px-3 py-2" />
              <button className="bg-red-500 text-white px-4 py-2 rounded-r">Apply</button>
            </div>
          </div>
          <div className="flex justify-between font-bold text-lg mb-6">
            <span>Total Cost</span>
            <span>${TotalPrice }</span>
          </div>
          <button onClick={handleOrder} className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
