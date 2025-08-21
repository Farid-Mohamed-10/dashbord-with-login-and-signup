import { Route, Routes } from "react-router-dom";

// Dashboard
import Dashboard from "./Pages/Dashboard/Dashboard";
// Users
import User from "./Pages/Dashboard/Users/User";
import UpdateUser from "./Pages/Dashboard/Users/UpdateUser";
import CreateUser from "./Pages/Dashboard/Users/CreateUser";
// Website
import Home from './Pages/Website/Home';
// Authentication
import SignUp from "./Pages/Website/Authentication/SignUp";
import Login from "./Pages/Website/Authentication/Login";
import RequireAuth from './Pages/Website/Authentication/RequireAuth';
import PersistLogin from "./Pages/Website/Authentication/PersistLogin";
import Products from "./Pages/Dashboard/Products/Products";
import NewProduct from "./Pages/Dashboard/Products/NewProduct";
import UpdateProduct from "./Pages/Dashboard/Products/UpdateProducts";


export default function App() {
  return (
    <div>
      {/* Public Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route element={<PersistLogin />} >
          <Route element={<RequireAuth />} >
            <Route path="/dashboard" element={<Dashboard />} >
              <Route path="users" element={<User />} />
              <Route path="user/create" element={<CreateUser />} />
              <Route path="users/:id" element={<UpdateUser />} />
              <Route path="products" element={<Products />} />
              <Route path="product/create" element={<NewProduct />} />
              <Route path="products/:id" element={<UpdateProduct />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}