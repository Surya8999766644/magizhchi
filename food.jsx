
import React, { useState } from "react";
import "./food.css";

function Food(props) {

    const [quantity, setQuantity] = useState(1);

    let totalPrice = props.price * quantity;

    let discount = 0;

    if (quantity >= 10) {
        discount = totalPrice * 20 / 100;
    }

    if (props.name === "Chicken Biryani" && quantity >= 5) {
        discount = totalPrice * 30 / 100;
    }

    let finalPrice = totalPrice - discount;

    return (
        <div className="food-card">

            <img src={props.image} />

            <h2>{props.name}</h2>

            <h3>₹{props.price}</h3>

            <h4>⭐ {props.rating}</h4>

            <div>
                <button onClick={() => {
                    if (quantity > 1) {
                        setQuantity(quantity - 1);
                    }
                }}>
                    -
                </button>

                <h3>{quantity}</h3>

                <button onClick={() => {
                    setQuantity(quantity + 1);
                }}>
                    +
                </button>
            </div>

            {quantity >= 10 ? (
                <div className="offer">
                    🎉 Free Delivery + 20% Discount!
                </div>
            ) : (
                <div>
                    Add 10 Foods to Get Offer!
                </div>
            )}

            {props.name === "Chicken Biryani" && quantity >= 5 ? (
                <div className="offer">
                    🎁 30% Discount + Free Chocolate!
                    <h3>🍫 1 Chocolate FREE</h3>
                </div>
            ) : null}

            <div>
                <h3>Total: ₹{totalPrice}</h3>

                <h3>Discount: ₹{discount}</h3>

                <h2>Final Price: ₹{finalPrice}</h2>
            </div>

            <button onClick={() => {

                props.setCartCount(
                    previous => previous + quantity
                );

                alert(props.name + " Added to Cart! Quantity: " + quantity);

            }}>
                Add to Cart
            </button>

        </div>
    );
}

export default Food;
