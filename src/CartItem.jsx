import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ onContinueShopping, plantsArray = [] }) => {
    const cart = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const [selectedName, setSelectedName] = useState("");

    // The same plant can belong to several categories. Offer it only once.
    const availablePlants = new Map();
    plantsArray.forEach((category) => {
        category.plants.forEach((plant) => {
            availablePlants.set(plant.name, plant);
        });
    });

    // Plants already in the cart have their own quantity controls.
    cart.forEach((item) => availablePlants.delete(item.name));

    const handleAddToCart = () => {
        const product = availablePlants.get(selectedName);
        if (product) {
            dispatch(addItem(product));
            setSelectedName("");
        }
    };

    // The product list stores prices as strings such as "$15".
    const calculateTotalCost = (item) => {
        const unitPrice = parseFloat(item.cost.substring(1));
        return unitPrice * item.quantity;
    };

    const calculateTotalAmount = () => {
        let total = 0;
        cart.forEach((item) => {
            total += calculateTotalCost(item);
        });
        return total;
    };

    const handleContinueShopping = (e) => {
        onContinueShopping(e);
    };

    const handleCheckoutShopping = () => {
        alert("Coming Soon!\nFunctionality to be added for future reference");
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({
            name: item.name,
            quantity: item.quantity + 1,
        }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1,
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    const actionStyle = {
        marginTop: 0,
        padding: "12px 20px",
        fontSize: "18px",
        fontWeight: 600,
    };

    return (
        <div className="cart-container" style={{ color: "#222", paddingBottom: "24px" }}>
            <h2 className="total_cart_amount" aria-live="polite">
                Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
            </h2>

            {cart.length === 0 && <p>Your cart is empty.</p>}

            {availablePlants.size > 0 && (
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px",
                        width: "500px",
                        maxWidth: "100%",
                    }}
                >
                    <select
                        aria-label="Choose a plant to add"
                        value={selectedName}
                        onChange={(e) => setSelectedName(e.target.value)}
                        style={{
                            flex: "1 1 200px",
                            minWidth: 0,
                            padding: "10px",
                            fontSize: "16px",
                            border: "1px solid #aaa",
                            borderRadius: "5px",
                            backgroundColor: "white",
                            color: "#222",
                        }}
                    >
                        <option value="">Choose a plant</option>
                        {Array.from(availablePlants.values()).map((plant) => (
                            <option key={plant.name} value={plant.name}>
                                {plant.name} ({plant.cost})
                            </option>
                        ))}
                    </select>
                    <button
                        type="button"
                        className="product-button"
                        disabled={!selectedName}
                        onClick={handleAddToCart}
                        style={{
                            ...actionStyle,
                            flex: "1 1 110px",
                            margin: 0,
                            borderRadius: "5px",
                            padding: "10px 16px",
                            fontSize: "16px",
                            backgroundColor: selectedName ? "#247438" : "#e0e5df",
                            color: selectedName ? "white" : "#475548",
                            cursor: selectedName ? "pointer" : "default",
                        }}
                    >
                        Add plant
                    </button>
                </div>
            )}

            {cart.map((item) => (
                <article
                    className="cart-item"
                    key={item.name}
                    style={{
                        maxWidth: "100%",
                        boxSizing: "border-box",
                        padding: "16px",
                        borderRadius: "8px",
                        gap: "16px",
                        alignItems: "center",
                    }}
                >
                    <img
                        className="cart-item-image"
                        src={item.image}
                        alt={item.name}
                        style={{ objectFit: "contain", maxHeight: "200px", margin: 0 }}
                    />

                    <div className="cart-item-details">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-cost">{item.cost} each</div>

                        <div className="cart-item-quantity">
                            <button
                                type="button"
                                className="cart-item-button cart-item-button-dec"
                                aria-label={`Decrease ${item.name} quantity`}
                                onClick={() => handleDecrement(item)}
                            >
                                -
                            </button>
                            <span className="cart-item-quantity-value">
                                {item.quantity}
                            </span>
                            <button
                                type="button"
                                className="cart-item-button cart-item-button-inc"
                                aria-label={`Increase ${item.name} quantity`}
                                onClick={() => handleIncrement(item)}
                            >
                                +
                            </button>
                        </div>

                        <div className="cart-item-total">
                            Subtotal: ${calculateTotalCost(item).toFixed(2)}
                        </div>
                        <button
                            type="button"
                            className="cart-item-delete"
                            aria-label={`Delete ${item.name}`}
                            onClick={() => handleRemove(item)}
                        >
                            Delete
                        </button>
                    </div>
                </article>
            ))}

            <div
                className="continue_shopping_btn"
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "12px",
                    marginTop: 0,
                }}
            >
                <button
                    type="button"
                    className="get-started-button"
                    style={actionStyle}
                    onClick={handleContinueShopping}
                >
                    Continue Shopping
                </button>
                <button
                    type="button"
                    className="get-started-button1"
                    style={actionStyle}
                    onClick={handleCheckoutShopping}
                >
                    Checkout
                </button>
            </div>
        </div>
    );
};

export default CartItem;
