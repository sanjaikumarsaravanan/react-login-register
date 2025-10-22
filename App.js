import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("register");
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  const registerUser = (user) => {
    setUsers([...users, user]);
    localStorage.setItem("users", JSON.stringify([...users, user]));
    alert("Registration Successful!");
    setCurrentPage("login");
  };

  const loginUser = (email, password) => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (foundUser) {
      alert(`Welcome ${foundUser.name}! Login Successful.`);
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      textAlign: "center",
      fontFamily: "Arial"
    }}>
      {currentPage === "register" ? (
        <Register onRegister={registerUser} switchPage={() => setCurrentPage("login")} />
      ) : (
        <Login onLogin={loginUser} switchPage={() => setCurrentPage("register")} />
      )}
    </div>
  );
}

export default App;
