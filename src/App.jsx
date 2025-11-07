import Signup from "./signup";
import Login from "./login";
import Home from "./home";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Nav from "./nav";
import Additem from "./Additem";
import Items from "./items";
import { Toaster } from "react-hot-toast";
import { useState } from "react";





function App (){
  const [loggedIn, setLoggedIn] = useState (false);
  return (
    
    <div className=" bg-gray-300 min-h-screen">
      
      <BrowserRouter>
      <Toaster />
        <Nav loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/additem" element={loggedIn?<Additem/>:<Navigate to="/login"/>} />
          <Route path="/items" element={ loggedIn?<Items/>:<Navigate to="/login"/>} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;