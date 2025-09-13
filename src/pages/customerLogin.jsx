import { useNavigate } from "react-router-dom"
import Dashboard from "../components/Dashboard"
import axios from "axios"
import { useState } from "react"
import { ToastContainer, toast } from 'react-toastify';

function CustomerLogin(){

    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    const [active, setActive] = useState("customer")

    const navigate = useNavigate()

  

    const handlecustomer = (e) => {
        e.preventDefault()
        const url = active === "customer" ? "http://localhost:7000/login/customer" : "http://localhost:7000/login/admin"
        const playload = active === "customer" ? {email: email, password: password} : { email: email, password: password}
        axios.post(url, playload).then((res) => {
            
            toast.success(`${active} login successful`)
            setTimeout(() => navigate( active === "customer" ? "/" : "/dashboard" ), 1500)
            localStorage.setItem(active === "customer" ? "customer" : "admin", JSON.stringify(res.data))

        
        }).catch((error) => {
            if(error){
                toast.error("invalid email or password")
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
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="email" placeholder="enter email"/><br /><br />
            <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="password" placeholder="enter password"/><br /><br />
  

            <button onClick={handlecustomer}  className="bg-white py-2 px-8 text-xl rounded-2xl my-2 ml-5">
                {active === "customer" ? "Login customer" : "Login Admin"}
            </button>
        </form>
        </div>

        <ToastContainer/>

    </div>
}

export default CustomerLogin