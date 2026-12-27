import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ onContinueShopping }) => {
    const cart = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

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
