import React, { useContext, useState } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

const CartItems = () => {
  const { all_products, cartItems, removeFromCart } = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState('');

  const totalAmount = all_products.reduce(
    (acc, product) => acc + product.new_price * (cartItems[product.id] || 0),
    0
  );

  const handlePromoSubmit = () => {
    console.log('Promo code submitted:', promoCode);
    // Implement discount logic here
  };

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_products
        .filter(product => cartItems[product.id] > 0)
        .map(product => (
          <div key={product.id}>
            <div className="cartitems-format">
              <img
                src={product.image}
                alt={product.name}
                className="cartitems-product-icon"
              />
              <p>{product.name}</p>
              <p>${product.new_price.toFixed(2)}</p>
              <button className="cartitems-quantity">{cartItems[product.id]}</button>
              <p>${(product.new_price * cartItems[product.id]).toFixed(2)}</p>
              <img
                src={remove_icon}
                onClick={() => removeFromCart(product.id)}
                alt="Remove item"
                className="cartitems-remove-icon"
              />
            </div>
            <hr />
          </div>
        ))}

      <div className="cartitems-promocode">
        <p>If you have a promo code, enter it here</p>
        <input
          type="text"
          placeholder="Enter promo code"
          value={promoCode}
          onChange={e => setPromoCode(e.target.value)}
        />
        <button onClick={handlePromoSubmit}>Submit</button>
      </div>

      <div className="cartitems-total">
        <h3>Subtotal: ${totalAmount.toFixed(2)}</h3>
        <p className="cartitems-total-text">
          Taxes and shipping calculated at checkout.
        </p>
        <hr />
        <h3>Total: ${totalAmount.toFixed(2)}</h3>
        <button className="cartitems-checkout-btn">Proceed to Buy</button>
      </div>
    </div>
  );
};

export default CartItems;
