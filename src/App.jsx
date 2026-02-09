// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryPage from "./pages/Category"
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminPage from "./pages/Admin";
import ProtectedRoute from "./layouts/ProtectedRoute";


function Page({ title }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-2xl font-semibold">
      {title}
    </div>
  );
}

export default function App() {
  return (
    <>
     

      <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/category/:category" element={<CategoryPage />} />      
        <Route path="/cart" element={<Page title="Cart" />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>    
        
      </Routes>
         
    </>
  );
}
