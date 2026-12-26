import { useState } from "react";
import "./Login.css";

function Login() {
  const [mode, setMode] = useState("login"); // "login" | "register" | "forgot"
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const getUsers = () => {
    const saved = localStorage.getItem("pam_users");
    return saved ? JSON.parse(saved) : [];
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage({ text: "", type: "" });
    setPassword("");
    setNewPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (mode === "register") {
      const exists = users.find((u) => u.email === cleanEmail);
      if (exists) {
        setMessage({ text: "This email is already registered.", type: "error" });
        return;
      }
      const updatedUsers = [
        ...users,
        { fullName: fullName.trim(), email: cleanEmail, password },
      ];
      localStorage.setItem("pam_users", JSON.stringify(updatedUsers));
      setMessage({
        text: "Account created! Now you can login.",
        type: "success",
      });
      setFullName("");
      setPassword("");
      setMode("login");
      return;
    }

    if (mode === "login") {
      const matchedUser = users.find(
        (u) => u.email === cleanEmail && u.password === password
      );
      if (!matchedUser) {
        setMessage({
          text: "Invalid email or password. Please register first.",
          type: "error",
        });
        return;
      }
      localStorage.setItem("pam_current_user", JSON.stringify(matchedUser));
      setMessage({
        text: `Welcome back, ${matchedUser.fullName}!`,
        type: "success",
      });
      setPassword("");
      return;
    }

    if (mode === "forgot") {
      const userIndex = users.findIndex((u) => u.email === cleanEmail);
      if (userIndex === -1) {
        setMessage({
          text: "No account found with this email.",
          type: "error",
        });
        return;
      }
      users[userIndex].password = newPassword;
      localStorage.setItem("pam_users", JSON.stringify(users));
      setMessage({
        text: "Password updated! Please login with your new password.",
        type: "success",
      });
      setNewPassword("");
      setMode("login");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>
            Premier <span>Auto Motors</span>
          </h1>
          <p>
            {mode === "login" && "Sign in to access your account"}
            {mode === "register" && "Create an account to book test drives"}
            {mode === "forgot" && "Reset your account password"}
          </p>
        </div>

        {mode !== "forgot" && (
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => switchMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              className={`auth-tab ${mode === "register" ? "active" : ""}`}
              onClick={() => switchMode("register")}
            >
              Register
            </button>
          </div>
        )}

        {message.text && (
          <div className={`auth-message ${message.type}`}>{message.text}</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="auth-input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {mode !== "forgot" ? (
            <div className="auth-input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          ) : (
            <div className="auth-input-group">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
          )}

          {mode === "login" && (
            <div className="auth-options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <button
                type="button"
                className="auth-link-btn"
                onClick={() => switchMode("forgot")}
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" className="auth-submit-btn">
            {mode === "login" && "Login"}
            {mode === "register" && "Create Account"}
            {mode === "forgot" && "Reset Password"}
          </button>
        </form>

        <p className="auth-footer-text">
          {mode === "login" && (
            <>
              Don't have an account?{" "}
              <span onClick={() => switchMode("register")}>Register</span>
            </>
          )}
          {mode === "register" && (
            <>
              Already have an account?{" "}
              <span onClick={() => switchMode("login")}>Login</span>
            </>
          )}
          {mode === "forgot" && (
            <>
              Remembered your password?{" "}
              <span onClick={() => switchMode("login")}>Back to Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default Login;