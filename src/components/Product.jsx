import { useNavigate } from "react-router-dom"
import img1 from "../images/watch1.jpg"
import img2 from "../images/watch2.jpg"
import Footer from "./Footer"
import Header from "./Header"
function Product() {
  const navigate=useNavigate();
  const handleAddToCart=()=>{
    const isLoggedIn=localStorage.getItem("isLoggedIn");
    if(isLoggedIn=="true"){
      navigate("/Cart");
    }else{
      alert("Please login first!");
      navigate("/Login");
    }
  }
  return (
    <>
    <Header/>
    <Footer/>    
      <div className="products">
        <div className="product">
          <img src={img1} alt="product1" />
          <h3>Watch 1</h3>
          <p>24,999/-</p>
          <button onClick={handleAddToCart}>Add to Cart</button>
        </div>

        <div className="product">
          <img src={img2} alt="product1" />
          <h3>Watch 2</h3>
          <p>20,999/-</p>
          <button onClick={handleAddToCart}>Add to Cart</button>
        </div>

      </div>  
    </>
  )
}

export default Product;