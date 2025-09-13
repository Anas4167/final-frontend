import { useNavigate } from "react-router-dom"
import Dashboard from "../components/Dashboard"
import axios from "axios"
import { useState } from "react"
import { ToastContainer, toast } from 'react-toastify';

function AddCustomer(){

    const [name , setName] = useState("")
    const [phone , setPhone] = useState("")
    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    const [active, setActive] = useState("customer")

    const navigate = useNavigate()

  

    const handlecustomer = (e) => {
        e.preventDefault()
        const url = active === "customer" ? "http://localhost:7000/create/customer" : "http://localhost:7000/create/admin"
        const playload = active === "customer" ? {name: name, phone: phone, email: email, password: password} : {name: name, email: email, password: password}
        axios.post(url, playload).then(() => {
            toast.success(`${active} regiter customer success`)
            setTimeout(() => navigate("/customerLogin"), 1500)
        
        }).catch((error) => {
            if(error){
                toast.error("this email already exist")
            }
        })
    }



    return <div className="flex gap-32">
        <Dashboard/>
        <div>
            
        <form className="bg-purple-500 ml-72 w-[500px] py-10 px-24 h-[75vh] mt-20 ">
           <div className="flex justify-center gap-10 my-5">
            
               <button type="button" onClick={() => setActive("customer")} className={`px-10 py-2 rounded-lg transition duration-200 ease-in-out ${  active === "customer" ? "bg-blue-500 text-white" : "border-2 border-black text-black"  }`} > customer</button>
               <button type="button"  onClick={() => setActive("admin")} className={`px-10 py-2 rounded-lg transition duration-200 ease-in-out ${ active === "admin" ? "bg-blue-500 text-white" : "border-2 border-black text-black" }`} > Admin</button>
            </div>

            <input value={name} onChange={(e) => setName(e.target.value)} className="w-72 h-8 pl-5 rounded-xl"  type="text" placeholder="enter name"/><br /><br />
            <input style={{display: active !== "customer" ? "none" : ""}} value={phone} onChange={(e) => setPhone(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="number" placeholder="enter phone"/><br /><br />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="email" placeholder="enter email"/><br /><br />
            <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="password" placeholder="enter password"/><br /><br />
  

            <button onClick={handlecustomer}  className="bg-white py-2 px-8 text-xl rounded-2xl my-2 ml-5">
                {active === "customer" ? "regiter customer" : "admin register"}
                </button>
        </form>
        </div>

        <ToastContainer/>

    </div>
}

export default AddCustomer