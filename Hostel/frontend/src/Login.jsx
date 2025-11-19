import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // default role
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // -----------------------------
    // DUMMY ROLE-BASED LOGIN
    // -----------------------------
    if (role === "admin" && email === "admin@gmail.com" && password === "admin123") {
      navigate("/admin-dashboard");
      return;
    }

    if (role === "warden" && email === "warden@gmail.com" && password === "warden123") {
      navigate("/warden-dashboard");
      return;
    }

    if (role === "staff" && email === "staff@gmail.com" && password === "staff123") {
      navigate("/staff-dashboard");
      return;
    }

    if (role === "student" && email === "student@gmail.com" && password === "student123") {
      navigate("/dashboard");
      return;
    }

    setError("Invalid credentials or role!");
  };

  return (
    <div className="login-container">
      <h2 className="text-2xl font-bold mb-4">Login</h2>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      <form onSubmit={handleSubmit}>
        {/* ROLE DROPDOWN */}
        <label className="block mb-2">Select Role:</label>
        <select
          className="border p-2 mb-3 w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="warden">Warden</option>
          <option value="staff">Staff</option>
          <option value="student">Student</option>
        </select>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          className="border p-2 mb-3 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-3 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="bg-emerald-600 text-white p-2 w-full mt-2"
        >
          Login
        </button>
        
      </form>
      
    </div>
  );
};

export default Login;
