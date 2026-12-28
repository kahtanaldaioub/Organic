import './index.css'
import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from "./layouts/MainLayout";
import LoadingState from "./components/LoadingState";

const Landing = lazy(() => import("./pages/landing"));
const Login = lazy(() => import("./pages/login"));
const Register = lazy(() => import("./pages/register"));
const Products = lazy(() => import("./pages/products"));
const AddProduct = lazy(() => import("./pages/AddProduct"));
const Orders = lazy(() => import("./pages/Orders"));
const Chats = lazy(() => import("./pages/chats"));
const Chat = lazy(() => import("./pages/Chat"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const SellerProfile = lazy(() => import("./pages/SellerProfile"));
const SellerAds = lazy(() => import("./pages/SellerAds"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const CartPage = lazy(() => import("./pages/CartPage"));
const NotFound = lazy(() => import("./pages/NotFound"));


function App() {
  return (
    <Router>
      <div className="App">
        <Suspense fallback={<LoadingState fullScreen label="Loading page..." />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/products" element={<Products />} />
              <Route path="/add-product" element={<AddProduct />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/chats" element={<Chats />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/seller/:sellerId" element={<SellerProfile />} />
              <Route path="/seller/ads" element={<SellerAds />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/chat/:userId" element={<Chat />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  )
}

export default App