
import React from "react";
import "./Product.css";

function Product(props) {

    function addToCart() {
        alert(props.name + " Added to Cart Successfully!");
    }

    return (
        <div className="product-card">

            <img src={props.image} alt={props.name} />

            <div className="product-details">

                <h2>{props.name}</h2>

                <h3>₹{props.price}</h3>

                <p>{props.description}</p>

                <button onClick={addToCart}>
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default Product;
