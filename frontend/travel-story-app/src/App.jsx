import { BrowserRouter as Router,Routes,Route,Navigate} from "react-router-dom";
import React from 'react'
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Home from "./pages/Auth/Home/Home";


const App=()=> {
  return (
    <div className="min-h-screen bg-teal-100">
      <Router>
        <Routes>
          <Route path="/" exact element={<Root/>} />
          <Route path="/dashboard" exact element={<Home/>} />
          <Route path="/login" exact element={<Login/>} />
          <Route path="/signup" exact element={<SignUp/>} />
      
        </Routes>
      </Router>
    </div>
  )
}

//Define the root component to handle the initial redirect
const Root = () => {
  //check f token exists in localstorage
  const isAuthenticated = !!localStorage.getItem("token");
  //Redirect to dashboard if authenticated, otherwise to login
  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};

export default App