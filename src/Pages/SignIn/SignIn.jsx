import React, { useState } from "react";
import styles from "./SignIn.module.css";
import { auth } from "../../utils/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { useAuth } from "../../utils/AuthContext";
import {
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import { FadeLoader } from "react-spinners";

/* ✅ Allowed email domains */
const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com"];

/* ✅ Email domain validator */
const isValidEmailDomain = (email) => {
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  return allowedDomains.includes(parts[1].toLowerCase());
};

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  /* 🔁 Redirect after login */
  const redirectTo = location.state?.from || "/";
  const message = location.state?.message || "";
  const isError = location.state?.isError || false;

  /* 🔤 Friendly Firebase errors */
  const getFriendlyError = (msg) => {
    if (msg.includes("auth/invalid-email")) return "Invalid email address.";
    if (msg.includes("auth/user-not-found")) return "User not found.";
    if (msg.includes("auth/wrong-password")) return "Incorrect password.";
    if (msg.includes("auth/email-already-in-use"))
      return "Email is already in use.";
    if (msg.includes("auth/weak-password"))
      return "Password must be at least 6 characters.";
    return "Something went wrong. Please try again.";
  };

  /* 🔐 SIGN IN */
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyError(err.message));
    } finally {
      setLoading(false);
    }
  };

  /* 🆕 CREATE ACCOUNT (WITH DOMAIN VALIDATION) */
  const handleCreateAccount = async () => {
    setError("");

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isValidEmailDomain(email)) {
      setError(
        "Please use a valid email domain (gmail.com, yahoo.com, or outlook.com)."
      );
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyError(err.message));
    } finally {
      setLoading(false);
    }
  };

  /* 🔁 Already logged in → redirect */
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <div className={styles.signinContainer}>
      {/* ⏳ Loading overlay */}
      {loading && (
        <div className={styles.loadingOverlay}>
          <FadeLoader color="#131921" />
        </div>
      )}

      <div className={styles.signinBox}>
        {/* 🏠 Logo */}
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          alt="Amazon"
          className={styles.signinLogo}
          onClick={() => navigate("/")}
        />

        <h2 className={styles.heading}>Sign In</h2>

        {/* 🔔 Message from protected route */}
        {message && (
          <p className={isError ? styles.error : styles.info}>
            {message}
          </p>
        )}

        {/* ❌ Error */}
        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={handleSignIn} className={styles.form}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className={styles.label}>Password</label>
          <input
            type="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className={styles.signinButton}
            disabled={loading}
          >
            Sign In
          </button>
        </form>

        <div className={styles.separator}>or</div>

        <button
          className={styles.createAccountButton}
          onClick={handleCreateAccount}
          disabled={loading}
        >
          Create your Amazon Account
        </button>
      </div>
    </div>
  );
}

export default SignIn;
