
import React, { useState } from "react";
import "./Store.css";

function Store(props) {

    const [quantity, setQuantity] = useState(1);

    const increase = () => {
        setQuantity(quantity + 1);
    };

    const decrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const addToCart = () => {
        props.onAdd(props, quantity);
        setQuantity(1);
    };

    return (
        <div className="store-card">

            <div className="product-image">
                <img src={props.image} alt={props.name} />
                <span className="category-tag">{props.category}</span>
            </div>

            <div className="product-details">

                <h3>{props.name}</h3>

                <div className="price-rating">
                    <span className="price">₹{props.price}</span>
                    <span className="rating">⭐ {props.rating}</span>
                </div>

                <div className="quantity-control">
                    <button onClick={decrease}>−</button>
                    <span>{quantity}</span>
                    <button onClick={increase}>+</button>
                </div>

                {quantity >= 5 && (
                    <p className="offer-message">
                        🎁 10% Bulk Purchase Offer!
                    </p>
                )}

                <button className="add-cart" onClick={addToCart}>
                    🛒 Add to Cart
                </button>

            </div>
        </div>
    );
}

export default Store;
