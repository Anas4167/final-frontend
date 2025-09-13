import { NavLink, useNavigate } from "react-router-dom"
import image1 from "../aasets/301780276a340f38b7a1ad24e32a89b7.jpg"
import { useEffect, useState } from "react"
import axios from "axios"
import { ToastContainer, toast } from 'react-toastify';
import Dashboard from "../components/Dashboard";

function BookList(){

    const [data , setData] = useState([])

    const navigate = useNavigate()

    const handleReadData = () => {
        axios.get("http://localhost:7000/read/product").then((res) => {
            setData(res.data)
        })
    }

    useEffect(() => {
        handleReadData()
    }, [])

    const deleteData = (id) => {
        axios.delete(`http://localhost:7000/delete/product/${id}`).then(() => {
              toast("deleted product success", {
                position: "top-center",
                outoClose: 2000,
                hideProgressBar: false,
                onClose: (() => navigate("/BookList"))
            })
        })
    }

    



    return <div className="flex gap-32">
      <Dashboard/>
        <div className="ml-60 mt-5">
            <NavLink to="/Addbooks"><button className="bg-purple-600 rounded-lg py-1 my-5 px-8 text-white">Add Books</button></NavLink>
        <table className="">
            <thead>
                <tr className="bg-purple-600 text-white">
                    <th className="">images</th>
                    <th className="pl-6">Name</th>
                    <th className="pl-6">price</th>
                    <th className="pl-6">desc</th>
                    <th className="pl-6">quantity</th>
                    <th className="pl-6">category</th>
                    <th className="pl-6">status</th>
                    <th className="pl-6">Action</th>
                </tr>
            </thead>

{
  data.map((item, index) => {
    return (
      <tbody key={item._id || index}>
        <tr>
          <td><img className="w-16 pt-5 hover:scale-150 transition-transform duration-200" src={`http://localhost:7000/allImages/${item.pImage}`} alt="" /></td>
          <td className="w-20 text-[0.8em] pt-5 pl-10 ">{item.name}</td>
          <td className="w-20 text-[0.8em] pt-5 pl-10 ">{item.price}</td>
          <td className="w-20 text-[0.8em] pt-5 pl-10 text-purple-500 ">{item.desc}</td>
          <td className="w-20 text-[0.8em] pt-5 pl-14 ">{item.quantity}</td>
          <td className="w-20 text-[0.8em] pt-5 pl-14 text-yellow-500">{item.category}</td>
          <td className={`w-20 text-[0.8em] pt-5 pl-10 ${item.status === "Available" ? "text-green-500" : "text-red-500"}`}>{item.status}</td>
          <td className="w-20 text-[0.8em] pt-5 pl-10">
            <div className="flex gap-5">
              <i onClick={() => deleteData(item._id)} className="fa-solid fa-trash text-red-500 pt-2"></i>
              <NavLink to={`/update/${item._id}`}><i className="fa-solid fa-edit text-green-500"></i></NavLink>
            </div>
          </td>
        </tr>
      </tbody>
    )
  })
}

           
        </table>
        </div>

        <ToastContainer/>

    </div>
}
export default BookList