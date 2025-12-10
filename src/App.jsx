import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Services from "./pages/Services";
import AllergyAdvised from "./pages/AllergyAdvised";
import PageNotFound from "./pages/PageNotFound";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Failure from "./paymentsystem/Failure";
import Success from "./paymentsystem/Success";
import Payment from "./paymentsystem/Payment";
import Register from "./authSystem/Register";
import Profile from "./authSystem/Profile";
import Login from "./authSystem/Login";

function App() {
  return (
    <>
      <Header />
      <div className="min-h-[80vh] p-1 ">
        <Routes>
          {/* Normal Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/allergyAdvised" element={<AllergyAdvised />} />

          {/* Product */}
          <Route path="/menu" element={<Menu />} />
          <Route path="/productDetail" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />

          {/* Auth System */}

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />

          {/* payment */}
          <Route path="/failure" element={<Failure />} />
          <Route path="/success" element={<Success />} />
          <Route path="/payment" element={<Payment />} />

          {/* PageNotFound */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}

export default App;
