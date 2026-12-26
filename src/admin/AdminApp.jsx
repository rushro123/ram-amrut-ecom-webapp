import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Overview from "./pages/Overview.jsx";
import Products from "./pages/Products.jsx";
import Orders from "./pages/Orders.jsx";
import Customers from "./pages/Customers.jsx";
import Coupons from "./pages/Coupons.jsx";
import * as sample from "./data.js";
import "./admin.css";
import useStored from "../useStored.js";

const PAGES = { Overview, Products, Orders, Customers, Coupons };
const fromHash = () => (PAGES[window.location.hash.slice(1)] ? window.location.hash.slice(1) : "Overview");

export default function AdminApp() {
  const [page, setPage] = useState(fromHash);
  // data is shared with the storefront through localStorage
  const [products, setProducts] = useStored("products", sample.products);
  const [orders, setOrders] = useStored("orders", sample.orders);
  const [customers, setCustomers] = useStored("customers", sample.customers);
  const [coupons, setCoupons] = useStored("coupons", sample.coupons);

  useEffect(() => {
    const onHash = () => setPage(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const Page = PAGES[page];
  return (
    <div className="adm">
      <Sidebar pages={Object.keys(PAGES)} current={page} />
      <main>
        <h1>{page}</h1>
        <Page {...{ products, setProducts, orders, setOrders, customers, setCustomers, coupons, setCoupons }} />
      </main>
    </div>
  );
}
