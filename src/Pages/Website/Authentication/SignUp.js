import { useContext, useState } from "react";
import Header from "../../../Components/Header";
import { User } from "../Context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

export default function SignUp() {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [Accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const navigate = useNavigate();

  // Cookie
  const cookie = new Cookies();

  // Get User
  const user = useContext(User);

  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post("http://127.0.0.1:8000/api/register", {
        name: Name,
        email: Email,
        password: Password,
        password_confirmation: passwordConfirmation,
      });
      const token = res.data.data.token;
      cookie.set('Bearer', token);
      const userDetails = res.data.data.user;
      user.setAuth({ token, userDetails });
      navigate('/dashboard');
    } catch (error) {
      if (error.response.status === 422) {
        setEmailError(true);  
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
          <form  onSubmit={Submit}>
            <label htmlFor="name">Name: </label>
            <input
              type='text'
              placeholder="Name..."
              id="name"
              value={Name}
              onChange={(e) => setName(e.target.value)}
            />
            {Name.length < 2 && Accept && <p className="error">Username must be more than 2 characters</p>}
            <label htmlFor="email">Email: </label>
            <input
              type='email'
              placeholder="Email..."
              id="email"
              value={Email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            {Accept && emailError && <p className="error">Email is already been taken</p>}
            <label htmlFor="password">Password: </label>
            <input
              type='password'
              placeholder="Password..."
              id="password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {Password.length < 8 && Accept && <p className="error">Password must more the 8 characters</p>}
            <label htmlFor="repeat password">Repeat Password: </label>
            <input
              type='password'
              placeholder="Repeat Password..."
              id="repeat password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
            />
            {passwordConfirmation !== Password && Accept && <p className="error">Password does not match</p>}
            <div style={{ textAlign: 'center' }}>
              <button type="submit">Register</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}