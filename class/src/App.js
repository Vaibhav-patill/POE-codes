import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: ""
    };
  }

  // Handle input changes
  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  // Handle form submit
  handleSubmit = (event) => {
    event.preventDefault();
    alert(
      `Registered Successfully!\nName: ${this.state.name}\nEmail: ${this.state.email}`
    );
  };

  render() {
    return (
      <div
        style={{
          width: "350px",
          margin: "50px auto",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px"
        }}
      >
        <h2 style={{ textAlign: "center" }}>Registration Form</h2>

        <form onSubmit={this.handleSubmit}>
          {/* Name Field */}
          <label>Name:</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={this.state.name}
            onChange={this.handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />

          {/* Email Field */}
          <label>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={this.state.email}
            onChange={this.handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />

          {/* Password Field */}
          <label>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={this.state.password}
            onChange={this.handleChange}
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              backgroundColor: "blue",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          >
            Register
          </button>
        </form>
      </div>
    );
  }
}

export default App;
