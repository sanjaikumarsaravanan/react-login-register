import React, { useState } from "react";

function Register({ onRegister, switchPage }) {
  const [user, setUser] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields!");
      return;
    }
    onRegister(user);
    setUser({ name: "", email: "", password: "" });
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
        />
        <br /><br />
        <input
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
        />
        <br /><br />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
        />
        <br /><br />
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={switchPage}
        >
          Login
        </span>
      </p>
    </div>
  );
}

export default Register;
