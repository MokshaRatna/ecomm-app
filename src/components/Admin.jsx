import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    thumbnail: ""
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(saved);
  }, []);

  const saveProducts = (updated) => {
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  const addProduct = () => {
    if (!newProduct.title || !newProduct.price || !newProduct.thumbnail) {
      alert("All fields required");
      return;
    }

    const updated = [...products, { ...newProduct, price: Number(newProduct.price) }];
    saveProducts(updated);

    setNewProduct({ title: "", price: "", thumbnail: "" });
  };

  const deleteProduct = (index) => {
    const updated = products.filter((_, i) => i !== index);
    saveProducts(updated);
  };

  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", textAlign: "center" }}>
        <h1>Admin Dashboard</h1>

        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Title"
          value={newProduct.title}
          onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
        /><br /><br />

        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        /><br /><br />

        <input
          type="text"
          placeholder="Image URL"
          value={newProduct.thumbnail}
          onChange={(e) => setNewProduct({ ...newProduct, thumbnail: e.target.value })}
        /><br /><br />

        <button onClick={addProduct}>Add Product</button>

        <hr />

        <h2>Manage Products</h2>

        <div className="products">
          {products.map((p, index) => (
            <div className="product" key={index}>
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>${p.price}</p>

              <button onClick={() => deleteProduct(index)}>Delete</button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Admin;
