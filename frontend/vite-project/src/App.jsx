import { useState } from "react";
import { signup } from "./api"; // <-- import your API function
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await signup({ username, password });
      setMessage(res.message || "Signup successful!");
      console.log("Backend response:", res);
    } catch (err) {
      setMessage("Signup failed");
      console.error(err);
    }
  };

  return (
    <div className="App">
      <h1>Signup Page</h1>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
