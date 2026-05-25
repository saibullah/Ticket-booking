// import Card from "./Component/Card";
// import Navbar from "./Component/Navbar";
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Home from './Home'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Card from './Component/Card'
import Detail from './Pages/Detail'
import Navbar from './Component/Navbar'
// import Addtcart from './Component/CardContext'
import CartContext from './Component/CardContext'
import AddtoCart from './Pages/AddtoCart'
import Login from './Pages/Login'
import ProtectRoute from './Component/ProtectRoute'

function App() {


  return (
    <div>
      <CartContext>
        <BrowserRouter>
          <Routes>
            <Route
              path="/home"
              element={
                <ProtectRoute> <> <Navbar /> <Card /> </> </ProtectRoute>} />
            <Route path='/' element={ <Login /> } />
            {/* <Route path="/home" element={<ProtectRoute><Card /></ProtectRoute>} /> */}
            <Route path="/contact" element={<ProtectRoute><Contact /></ProtectRoute>} />
            <Route path="/about-us" element={<ProtectRoute><About /></ProtectRoute>} />
            <Route path="/detail/:id" element={<ProtectRoute><Detail /></ProtectRoute>} />
            <Route path="/add-to-card" element={<ProtectRoute><AddtoCart /></ProtectRoute>} />

          </Routes>


        </BrowserRouter>
      </CartContext>
    </div>
  );
}

export default App;
