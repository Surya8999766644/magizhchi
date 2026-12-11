CREATE DATABASE food_order;
CREATE TABLE food_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    category VARCHAR(50),
    availability BOOLEAN DEFAULT TRUE
);
INSERT INTO food_items
(name, price, category, availability)
VALUES
('Burger', 120, 'Fast Food', TRUE),
('Pizza', 250, 'Fast Food', TRUE),
('Biryani', 180, 'Main Course', TRUE),
('Ice Cream', 80, 'Dessert', FALSE);

SELECT * FROM food_items
WHERE availability = TRUE;