import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User } from "./Context/UserContext";
import Header from './../../Components/Header';


export default function Products() {
  const [products, setProducts] = useState([]);
  const [runUseEffect, setRunUseEffect] = useState(0);

  const context = useContext(User);
  const token = context.auth.token;

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/product/show", {
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => {
        console.log(res);  
        return res.data;
      })
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, [runUseEffect, token]);  // <-- depend on runUseEffect

  const showProducts = products.map((product, index) => (
    <tr key={index}>
      <td>{index + 1}</td>
      <td>{product.title}</td>
      <td>{product.description}</td>
      <td>
        <Link to={`/dashboard/products/${product.id}`}>
          <i className="fa-solid fa-pen-to-square"
            style={{ color: '#74afb9', fontSize: '20px', paddingRight: '10px' }}></i>
        </Link>
        <i className="fa-solid fa-trash"
          onClick={() => deleteProduct(product.id)}
          style={{ color: 'red', fontSize: '20px', cursor: 'pointer' }}></i>
      </td>
    </tr>
  ));

  async function deleteProduct(id) {
    try {
      const res = await axios.delete(`http://127.0.0.1:8000/api/product/delete/${id}`, {
        headers: {
          Authorization: "Bearer " + token,
        }
      }
      );
      if (res.status === 200) {
        // Trigger re-fetch
        setRunUseEffect((prev) => prev + 1); 
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="home-parent">
      <Header />
      <div className="home-content">
        <div style={{ padding: "20px" }}>
          <h1>Our Products</h1>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {showProducts}
            </tbody>
          </table>
        </div>
        <div className="add-products">
          <Link to="/dashboard/product/create" className="btn">Add Products</Link>
        </div>
      </div>
    </div>
  );
}