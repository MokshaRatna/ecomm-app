import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Products1() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products"));

    if (savedProducts && savedProducts.length > 0) {
      setProducts(savedProducts);
    } else {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          setProducts(data.products);
          localStorage.setItem("products", JSON.stringify(data.products));
        });
    }
  }, []);

  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px" }}>
        <h1 style={{ textAlign: "center" }}>Products</h1>

        <div className="products">
          {products.map((item, index) => (
            <div className="product" key={index}>
              <img src={item.thumbnail} alt={item.title} />
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products1;
