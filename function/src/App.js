import React, { useState } from "react";
// import "./App.css";
function App() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password } = data;
    console.log(data);
    alert(
      `Registered Successfully!\nName: ${name}\nEmail: ${email}\nPassword: ${password}`
    );
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <form
        style={{ width: "90%", padding: "8px", margin: "5px 0" }}
        onSubmit={handleSubmit}
      >
        <h2>Registration Form</h2>
        <input
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          name="name"
          onChange={handleChange}
          placeholder="Enter Name"
        />
        <input
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          name="email"
          onChange={handleChange}
          placeholder="Enter Email"
        />
        <input
          style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          type="password"
          name="password"
          onChange={handleChange}
          placeholder="Enter Password"
        />
        <button
          style={{
            backgroundColor: "blue",
            color: "wheat",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
export default App;
