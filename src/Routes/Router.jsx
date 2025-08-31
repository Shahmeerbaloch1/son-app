
import { Route, Routes } from "react-router-dom";
import Home from "../pages/HomeDot";

import Login from "../pages/LoginPage";


let Provider = () => {
  


  return (
    <div>
    <Routes>
        <Route path="/login" element={<Login />}/>
        <Route path="/" element={<Home />}  />
  </Routes>
  </div>
  );
}

export default Provider;
