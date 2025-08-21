import axios from "axios";
import { Link } from "react-router-dom";
import Cookies from "universal-cookie";

export default function Header() {
  const cookie = new Cookies();
  const token = cookie.get("Bearer");

  async function handleLogout() {
    try {
      await axios.post("http://127.0.0.1:8000/api/logout", null, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      cookie.remove("Bearer");
    }
    catch (error) {
      console.log(error);
    }
    window.location.pathname = "/";
  }

  return (
    <div className="container shadow">
      <nav className="d-flex p-2">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
          <Link to="/" className="home">Home</Link>
          <Link to="/about" className="about">About</Link>
        </div>
        <div className="d-flex">
          {!token ? (
              <>
                <Link
                  to="/register"
                  style={{ textAlign: 'center' }}
                  className="register-nav">
                  Register
                </Link>
                <Link
                  to="/login"
                  style={{ textAlign: 'center' }}
                  className="register-nav">
                  Log In
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  style={{ textAlign: 'center' }}
                  className="register-nav">
                  Dashboard
                </Link>
                <div className="register-nav" onClick={handleLogout}>Log Out</div>
              </>
            )}
        </div>
      </nav>
    </div>
  );
}