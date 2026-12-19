import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

export default function App() {
  const [cart, setCart] = useState(0);
  return (
    <>
      <Navbar cart={cart} />
      <Home onAdd={(qty) => setCart((c) => c + qty)} />
      <Footer />
    </>
  );
}
