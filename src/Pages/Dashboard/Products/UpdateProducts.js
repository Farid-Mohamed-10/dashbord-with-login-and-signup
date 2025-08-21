import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User } from "../../Website/Context/UserContext";

export default function UpdateProduct() {
  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");
  const [Image, setImage] = useState("");
  const id = window.location.pathname.split("/").slice(-1)[0];

  const [Accept, setAccept] = useState(false);
  const context = useContext(User);
  const token = context.auth.token;
  
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/product/showbyid/${id}`, {
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + token,
      },
    })
      .then((data) => {
        console.log(data)
        setTitle(data.data[0].title)
        setDescription(data.data[0].description)
      })
      .catch((err) => console.log(Error(err)));
  }, []); 

  async function Submit(e) {
    e.preventDefault();
    setAccept(true);
    try {
      const formData = new FormData();
      formData.append('title', Title);
      formData.append('description', Description);
      formData.append('image', Image);

      let res = await axios.post(
        `http://127.0.0.1:8000/api/product/update/${id}`, formData,
        {
          headers: {
            Authorization: "Bearer " + token,
          }
        }
      );
      navigate('/dashboard/products');
    } catch (error) {
      console.log(error);
      setAccept(true);
    }
  }

  return (
    <div>
      <div className="">
        <div className="">
          <form  onSubmit={Submit}>
            <label htmlFor="title">Title: </label>
            <input
              type='text'
              placeholder="Title..."
              id="title"
              value={Title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {Title.length < 1 && Accept && <p className="error">Title is required</p>}
            <label htmlFor="description">Description: </label>
            <input
              type='text'
              placeholder="Description..."
              id="description"
              value={Description}
              required
              onChange={(e) => setDescription(e.target.value)}
            />
            {/* {Accept && emailError && <p className="error">Email is already been taken</p>} */}
            <label htmlFor="image">Image: </label>
            <input
              type='file'
              placeholder="Image..."
              id="image"
              onChange={(e) => setImage(e.target.files.item(0))}
            />
            {/* {Password.length < 8 && Accept && <p className="error">Password must more the 8 characters</p>} */}
            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn">Update Product</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}