import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

function UpdateCustomer(){

        const [name , setName] = useState("")
        const [phone , setPhone] = useState("")
        const [email , setEmail] = useState("")
        const [password , setPassword] = useState("")

        
        const params = useParams()

        // const navigate = useNavigate()

        const readSinglecustomer = () => {
            axios.get(`http://localhost:7000/read/singleDatas/${params.id}`).then((res) => {
                setName(res.data[0].name)
                setPhone(res.data[0].phone)
                setEmail(res.data[0].email)
                setPassword(res.data[0].password)

            }).catch((error) => console.log(error))

        }

        useEffect(() => {
            readSinglecustomer()
        })


    return <div>
         <form className="bg-purple-500 ml-72 w-[500px] py-10 px-24 h-[75vh] mt-20 ">
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-72 h-8 pl-5 rounded-xl"  type="text" placeholder="enter name"/><br /><br />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="number" placeholder="enter phone"/><br /><br />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="email" placeholder="enter email"/><br /><br />
            <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="password" placeholder="enter password"/><br /><br />
  

            <button  className="bg-white py-2 px-8 text-xl rounded-2xl my-2 ml-5">send</button>
        </form>

    </div>
}

export default UpdateCustomer