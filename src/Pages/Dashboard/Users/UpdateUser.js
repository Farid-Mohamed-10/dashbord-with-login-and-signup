import { useContext, useEffect, useState } from "react";
import { User } from "../../Website/Context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UpdateUser() {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [Accept, setAccept] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const navigate = useNavigate();

  const context = useContext(User);
  const token = context.auth.token;

  const id = window.location.pathname.split("/").slice(-1)[0];
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/user/showbyid/${id}`, {
      headers: {
        Authorization: "Bearer " + token,
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data[0].name);
        setEmail(data[0].email);
      });
  }, [id]);

  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      let res = await axios.post(
        `http://127.0.0.1:8000/api/user/update/${id}`,
        {
        name: Name,
        email: Email,
        password: Password,
        password_confirmation: passwordConfirmation,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          }
        }
      );
      navigate('/dashboard/users');
    } catch (error) {
      if (error.response.status === 422) {
        setEmailError(true);  
      }
      setAccept(true);
    }
  }

  return (
    <div>
      <div className="">
        <div className="">
          <form onSubmit={Submit}>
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
            <label htmlFor="repeat password">Confirm Password: </label>
            <input
              type='password'
              placeholder="Repeat Password..."
              id="repeat password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
            />
            {passwordConfirmation !== Password && Accept && <p className="error">Password does not match</p>}
            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn">Update User</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}