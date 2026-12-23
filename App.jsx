
import React from "react";
import Product from "./components/product.jsx";
import "./App.css";

function App() {

    return (
        <div className="container">

            <h1>MY PRODUCT STORE</h1>

            <div className="product-container">

                <Product
                    name="Cricket Bat"
                    price="15000"
                    description="High quality cricket bat made from premium willow wood."
                    image="https://i.pinimg.com/736x/98/c0/da/98c0dad49f7ecec4e6acbe85c415f6a7.jpg"
                />

                <Product
                    name="Cricket Ball"
                    price="2500"
                    description="Cricket ball made from high-quality leather for professional play."
                    image="https://i.pinimg.com/736x/68/d7/f9/68d7f9e727f6f8497ccc42bb05301e4c.jpg"
                />

                <Product
                    name="Cricket Jersey"
                    price="1800"
                    description="Indian vintage cricket jersey made from breathable fabric for comfort during play."
                    image="https://i.pinimg.com/1200x/a2/ba/2c/a2ba2c3c4a9d1e221b2e8c4ca5e0b8a3.jpg"
                />



            </div>

        </div>
    );
}

export default App;
