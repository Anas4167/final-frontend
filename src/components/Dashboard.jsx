import { useState } from "react"
import { Link, NavLink } from "react-router-dom"

function Dashboard(){

    const [show, setShow] = useState(false)

    const handleShow = () => {
        setShow(true)
    }

    const handleLogOut = () => {
        localStorage.removeItem("admin")
    }


    return <div>


        <div style={{ width: show === true ? "200px" : "300px" }} className="w-72 h-screen fixed text-white bg-purple-600">
            <i onClick={handleShow} className="fa-solid fa-angle-right absolute text-2xl top-5 right-5"></i>
           <NavLink to="/dashboard"> <h1 className="pt-32 pl-8 font-medium text-xl"> <i className="fa-solid fa-table-columns pr-10"></i>Dashboard</h1></NavLink>
            <NavLink to="/Addbooks"><h1 className=" py-6 pl-8 font-medium text-xl"> <i className="fa-solid fa-book pr-10"></i>Add Books</h1></NavLink>
           <NavLink to="/BookList"> <h1 className=" pl-8 font-medium text-xl"> <i className="fa-solid fa-plus pr-10"></i>Books</h1></NavLink>
           <NavLink to="/customer"> <h1 className=" py-7 pl-8 font-medium text-xl"> <i className="fa-solid fa-user pr-10"></i>customer</h1></NavLink>
            <h1 className=" pl-8 font-medium text-xl"> <i className="fa-solid fa-cart-shopping pr-10"></i>Orders</h1>
            <h1 className=" py-7 pl-8 font-medium text-xl"> <i className="fa-solid fa-cart-shopping pr-10"></i>Add Orders</h1>
            <h1 className=" pl-8  font-medium text-xl"> <i className="fa-solid fa-bug pr-10"></i>Setting</h1>
           <Link to="/customerLogin"> <h1 onClick={handleLogOut} className=" pl-8 py-7 font-medium text-xl"> <i className="fa-solid fa-l pr-10"></i>LogOut</h1></Link>

        </div>
       

    </div>
}
export default Dashboard