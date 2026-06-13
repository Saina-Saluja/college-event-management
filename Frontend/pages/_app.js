import "../styles/globals.css";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function App({ Component, pageProps }) {

  const router = useRouter();

  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {

    setLoggedIn(!!localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));

  }, [router.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setLoggedIn(false);
    router.push("/login");
  };

  return (
    <>
      <nav>
        <Link href="/">Home</Link>

        {(role === "admin" || role === "manager") && (
          <Link href="/create-event">
            Create Event
          </Link>
        )}

        {!loggedIn ? (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </nav>

      <Component {...pageProps} />
    </>
  );
}