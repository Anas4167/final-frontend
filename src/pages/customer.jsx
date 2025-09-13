import { useEffect, useState } from "react"
import Dashboard from "../components/Dashboard"
import axios from "axios"
import { NavLink } from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';

function Customer(){

    const [data, setData] = useState([])

   const handleReadData = () => {
    axios.get("http://localhost:7000/read/customer").then((res) => {
    setData(res.data)
        })
    }
   useEffect(() => {
     handleReadData()
   }, [])

      const deleteData = (id) => {
        axios.delete(`http://localhost:7000/delete/customer/${id}`).then(() => {
              toast("deleted customer success", {
                position: "top-center",
                outoClose: 2000,
                hideProgressBar: false,
                onClose: (() => navigate("/customer"))
            })
        })
    }


    return <div >

        <div className="flex gap-32">
            

        <Dashboard/>
        
     <div>
    <table className="ml-60 mt-5">
             
               <thead>
                <tr className="bg-purple-600 text-white">
                    <th className="pl-6">Name</th>
                    <th className="pl-6">phone</th>
                    <th className="pl-6">email</th>
                    <th className="pl-6">password</th>
                    <th className="pl-6">Action</th>
                </tr>
                
            </thead>
            {
                data.map((item)=> {
                    return <tbody>
                            <tr>
                            <td className="w-20 text-[0.8em] pt-5 pl-10 ">{item.name}</td>
                            <td className="w-20 text-[0.8em] pt-5 pl-10 ">{item.phone}</td>
                            <td className="w-20 text-[0.8em] pt-5 pl-10 text-purple-500 ">{item.email}</td>
                            <td className="w-20 text-[0.4em] pt-5 pl-14 ">{item.password}</td>
                            <td className="w-20 text-[0.8em] pt-5 pl-10">
                                <div className="flex gap-5">
                                <i onClick={() => deleteData(item._id)} className="fa-solid fa-trash text-red-500 pt-2"></i>
                                <NavLink to={`/updateCustomer/${item._id}`}><i className="fa-solid fa-edit text-green-500 pt-2"></i></NavLink>
                                </div>
                            </td>
                            </tr>
                        </tbody>
                })
            }

    </table>
    </div>
    </div>

    <ToastContainer/>

    
    </div>
}

export default Customer