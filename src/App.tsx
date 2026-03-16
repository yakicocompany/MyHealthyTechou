import { Routes, Route } from "react-router-dom"
import Navbar from "./Components/NavBar"
import Home from "./pages/Home"
import Trending from "./pages/Trending"
import Popular from "./pages/Popular"
import About from "./pages/About"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  return (
    <div className="">
      {/* Navbar */}
      <Navbar/>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/login" element={<Login />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register/>} />
      </Routes>
    </div>
  )
}

export default App
