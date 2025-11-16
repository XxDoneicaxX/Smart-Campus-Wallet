import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Rewards from "./pages/Rewards";
import TopUpSuccess from "./pages/TopUpSuccess";
import Insights from "./pages/Insights";
import Categories from "./pages/Categories";
import Pay from "./pages/Pay";
import Scan from "./pages/Scan";
import Checkout from "./pages/Checkout";
import PaymentSuccess from "./pages/PaymentSuccess";



export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/success" element={<TopUpSuccess />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/pay/:category" element={<Pay />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/checkout/:category" element={<Checkout />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />

      </Routes>
    </Layout>
  );
}




