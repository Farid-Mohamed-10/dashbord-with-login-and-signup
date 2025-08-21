import { useContext, useState } from "react";
import Header from "../../../Components/Header";
import { User } from "../Context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

export default function SignUp() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState('');
  const [Accept, setAccept] = useState(false);
  const [err, setErr] = useState(false);
  const navigate = useNavigate();

  // Cookie
  const cookie = new Cookies();

  // Get User
  const user = useContext(User);

  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post("http://127.0.0.1:8000/api/login", {
        email: Email,
        password: Password,
      });
      const token = res.data.data.token;
      cookie.set('Bearer', token);
      const userDetails = res.data.data.user;
      user.setAuth({ token, userDetails });
      navigate('/dashboard');
    } catch (error) {
      if (error.response.status === 401) {
        setErr(true);
      }
      setAccept(true);
    }
  }

  return (
    <div>
      {" "}
      <Header />
      <div className="parent login">
        <div className="register login">
          <form onSubmit={Submit}>
            <label htmlFor="email">Email: </label>
            <input
              type='email'
              placeholder="Email..."
              id="email"
              value={Email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="password">Password: </label>
            <input
              type='password'
              placeholder="Password..."
              id="password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {Password.length < 8 && Accept && <p className="error">Password must more the 8 characters</p>}
            <div style={{ textAlign: 'center' }}>
              <button type="submit">Login</button>
            </div>
            {Accept && err && <p className="error">Email or password is wrong</p>}
          </form>
        </div>
      </div>
    </div>
  );
}