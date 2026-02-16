import { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ border: "1px solid blue", padding: "10px", margin: "10px" }}>
      <h3>Login Status</h3>

      {/* Ternary Operator */}
      <p>{isLoggedIn ? "Welcome, User" : "Please Login"}</p>

      {/* && Operator */}
      {isLoggedIn && <p>You are successfully logged in.</p>}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default LoginStatus;
