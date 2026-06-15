import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddProduct from "./pages/AddProduct";
import ShowProducts from "./pages/ShowProducts";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<AddProduct />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/show" element={<ShowProducts />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
