import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';
import Dashboard from "../components/Dashboard";

function Updateprod(){

        const [name , setName] = useState("")
        const [price , setPrice] = useState("") 
        const [desc , setDesc] = useState("") 
        const [quantity , setQuantity] = useState("") 
        const [imgages , setImages] = useState("") 
        const [category , setCategory] = useState("") 

        const params = useParams()

        const navigate = useNavigate()


        const readSingleProd = () => {
            axios.get(`http://localhost:7000/read/singleData/${params.id}`).then((res) => {
                setName(res.data[0].name)
                setPrice(res.data[0].price)
                setDesc(res.data[0].desc)
                setQuantity(res.data[0].quantity)
                setImages (res.data[0].pImage)
                setCategory (res.data[0].category)

            }).catch((error) => console.log(error))

        }

        useEffect(() => {
            readSingleProd()
        }, [])

    const formData = new FormData()

    formData.append("name",name)
    formData.append("price",price)
    formData.append("desc",desc)
    formData.append("quantity",quantity)
    formData.append("img",imgages)
    formData.append("category",category)

        const updateProd = (e) => {
            e.preventDefault()
            axios.put(`http://localhost:7000/update/product/${params.id}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }

            }).then(() => {
                  toast("regiter product success", {
                     position: "top-center",
                     outoClose: 2000,
                     hideProgressBar: false,
                     onClose: (() => navigate("/BookList"))
                  })
            }).catch((error) => console.log(error))
        }





    return <div className="flex gap-32">

        <Dashboard/>

        <form className="bg-purple-600 ml-72 w-[500px] py-10 px-24 h-[65vh] mt-20 ">
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-72 h-8 pl-5 rounded-xl"  type="text" placeholder="enter name"/><br /><br />
            <input value={price} onChange={(e) => setPrice(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="number" placeholder="enter price"/><br /><br />
            <input value={desc} onChange={(e) => setDesc(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="text" placeholder="enter desc"/><br /><br />
            <input value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="number" placeholder="enter quantiti"/><br /><br />
            <input value={category} onChange={(e) => setCategory(e.target.value)} className="w-72 h-8 pl-5 rounded-xl" type="text" placeholder="enter category"/><br /><br />
            <input  onChange={(e) => setImages(e.target.files[0])} className="w-72 h-8 pl-5 rounded-xl" type="file" name="" id="" />
            
            <button onClick={updateProd} className="bg-white py-2 px-8 text-xl rounded-2xl my-2 ml-5">update</button>
        </form>


        <ToastContainer/>

    </div>
}
export default Updateprod