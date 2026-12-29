
import React, { useState } from "react";
import Food from "./components/food";
import "./App.css";

function App() {

    const [cartCount, setCartCount] = useState(0);

    const foods = [
        {
            id: 1,
            name: "Chicken Burger",
            price: 150,
            rating: 4.7,
            image: "https://i.pinimg.com/736x/4e/22/d6/4e22d673686714814e5ceab26a8499f5.jpg"
        },
        {
            id: 2,
            name: "Pizza",
            price: 200,
            rating: 4.6,
            image: "https://i.pinimg.com/736x/5b/6a/b8/5b6ab8e8d0ad93750818677543595109.jpg"
        },
        {
            id: 3,
            name: "Old Rice",
            price: 100,
            rating: 5,
            image: "https://i.pinimg.com/736x/d6/8f/1e/d68f1e2e51e54879e723633c865d4f22.jpg"
        },
        {
            id: 4,
            name: "Chicken Biryani",
            price: 180,
            rating: 4.8,
            image: "https://i.pinimg.com/736x/e9/bf/45/e9bf455a5ece8a19b3f2d56bd6c0bfd7.jpg"
        },
        {
            id: 5,
            name: "Sandwich",
            price: 120,
            rating: 4.4,
            image: "https://i.pinimg.com/736x/91/ca/fb/91cafb4d01b36f5b6ef4a9df40eaefb6.jpg"
        },
        {
            id: 6,
            name: "Adhara Meals",
            price: 90,
            rating: 4.6,
            image: "https://i.pinimg.com/736x/f2/dc/f1/f2dcf161ec8ccb215d4a1690ccd3703f.jpg"
        },
        {
            id: 7,
            name: "Chicken Roll",
            price: 130,
            rating: 4.5,
            image: "https://i.pinimg.com/736x/9b/5c/9a/9b5c9ac80595df8aca8ee3c045738a9f.jpg"
        },
        {
            id: 8,
            name: "Chocolate Milkshake",
            price: 110,
            rating: 4.7,
            image: "https://i.pinimg.com/736x/d1/0d/1a/d10d1a81122fff386dc6ab99c02f88bf.jpg"
        }
    ];

    return (
        <div>

            <h1>Food Ordering Menu</h1>

            <h2>🛒 Cart: {cartCount}</h2>

            <div className="food-container">

                {foods.map((food) => (
                    <Food
                        key={food.id}
                        name={food.name}
                        price={food.price}
                        rating={food.rating}
                        image={food.image}
                        setCartCount={setCartCount}
                    />
                ))}

            </div>

        </div>
    );
}

export default App;
