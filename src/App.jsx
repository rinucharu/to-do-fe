import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Landing from "./Pages/Landing";
import Task from "./Pages/Task";
import UserPage from "./Pages/UserPage";
import CreateProduct from "./Pages/CreateProduct";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Task />} />
        <Route path="/user" element={<UserPage />} />
         <Route path="/list/create" element={<CreateProduct />} />
      </Routes>
    </>
  );
}

export default App;
