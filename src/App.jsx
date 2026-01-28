import { useEffect, useState } from "react";
import "./App.css";
import Module from "./Module";
import Login from "./login";
import Products from "./products";
import ProductDetail from "./productdetails";  // 
import { Route, Routes } from "react-router";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("ABC");

  useEffect(() => {
    console.log("Count has changed:", count);
  }, [count]);

  useEffect(() => {
    console.log("DID MOUNT");
    return () => {
      console.log("DID UNMOUNT");
    };
  }, []);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <>
      <div className="">
        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />  {/* ← THÊM */}
          <Route path="/login/:id" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}

export default App;