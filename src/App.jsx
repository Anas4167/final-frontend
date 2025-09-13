import Dashboard from "./components/Dashboard"
import { Route, Routes } from "react-router-dom";
import BookList from "./pages/bookList";
import AddBooks from "./pages/AddBooks";
import Updateprod from "./pages/updateprod";
import MainPage from "./components/mianPage";
import Cart from "./pages/cart";
import Customer from "./pages/customer";
import AddCustomer from "./pages/addCustomer";
import UpdateCustomer from "./pages/updatecustomer";
import CustomerLogin from "./pages/customerLogin";
import ProtectedRouter from "./pages/protectedRouter";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/dashboard" element={<ProtectedRouter><Dashboard /></ProtectedRouter> } />
        <Route path="/" element={<MainPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/BookList" element={<BookList />} />
        <Route path="/Addbooks" element={<AddBooks />} />
        <Route path="/update/:id" element={<Updateprod />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/addCustomer" element={<AddCustomer />} />
        <Route path="/updateCustomer/:id" element={<UpdateCustomer />} />
        <Route path="/customerLogin" element={<CustomerLogin />} />
      </Routes>
    </div>
  );
}

export default App;
