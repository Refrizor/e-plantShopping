import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {removeItem, updateQuantity} from './CartSlice';
import './CartItem.css';

// Convert a price like $15 into a number, just did 0 as fallback
function parseCost(price) {
    const numericPrice = parseFloat(price.substring(1));
    return Number.isNaN(numericPrice) ? 0 : numericPrice;
}

const CartItem = ({onContinueShopping, onItemRemoved}) => {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    // Calculate total amount for all products in the cart
    const calculateTotalAmount = () => {
        return cart.reduce((runningTotal, currentItem) => {
            const cost = parseCost(currentItem.cost);
            return runningTotal + cost * currentItem.quantity;
        }, 0);
    }

    const calculateTotalQuantity = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }

    const handleContinueShopping = (e) => {
        e.preventDefault();
        onContinueShopping(e);
    };

    const handleCheckout = (e) => {
        e.preventDefault();
        alert('Coming soon!');
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({name: item.name, amount: item.quantity + 1}))
    };

    const handleDecrement = (item) => {
        if(item.quantity < 2){
            handleRemove(item);
            return;
        }
        dispatch(updateQuantity({name: item.name, amount: item.quantity - 1}))
    };

    const handleRemove = (item) => {
        onItemRemoved(item.name);
        dispatch(removeItem(item.name));
    };

    // Calculate total cost based on quantity for an item
    const calculateTotalCost = (item) => {
            const itemCost = parseCost(item.cost);
            return itemCost * item.quantity;
    };

    return (
        <div className="cart-container">
            <h2 style={{color: 'black'}}>Total Cart Amount: ${calculateTotalAmount()}</h2>
            <h3 style={{color: 'black'}}>Total Plants: {calculateTotalQuantity()}</h3>
            <div>
                {cart.map(item => (
                    <div className="cart-item" key={item.name}>
                        <img className="cart-item-image" src={item.image} alt={item.name}/>
                        <div className="cart-item-details">
                            <div className="cart-item-name">{item.name}</div>
                            <div className="cart-item-cost">{item.cost}</div>
                            <div className="cart-item-quantity">
                                <button className="cart-item-button cart-item-button-dec"
                                        onClick={() => handleDecrement(item)}>-
                                </button>
                                <span className="cart-item-quantity-value">{item.quantity}</span>
                                <button className="cart-item-button cart-item-button-inc"
                                        onClick={() => handleIncrement(item)}>+
                                </button>
                            </div>
                            <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
                            <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
            <div style={{marginTop: '20px', color: 'black'}} className='total_cart_amount'></div>
            <div className="continue_shopping_btn">
                <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping
                </button>
                <br/>
                <button className="get-started-button1" onClick={(e) => handleCheckout(e)}>Checkout</button>
            </div>
        </div>
    );
};

export default CartItem;

