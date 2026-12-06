
import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Itinerary from "./pages/Itinerary";
import Budget from "./pages/Budget";
import Checkout from "./pages/Checkout";
import Preferences from "./pages/Preferences";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/itinerary" element={<Itinerary />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/preferences" element={<Preferences />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
