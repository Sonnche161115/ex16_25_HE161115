import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateCart, removeFromCart, clearCart } from '../redux/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncreaseQuantity = (item) => {
    dispatch(updateCart({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(updateCart({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  const handleCustomQuantityChange = (id, value) => {
    const qty = parseInt(value, 10);
    if (!isNaN(qty)) {
      dispatch(updateCart({ id, quantity: Math.max(1, qty) }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all items in the cart?')) {
      dispatch(clearCart());
    }
  };

  return (
    <div className="cart-container">
      <div className="section-header">
        <div>
          <h2>Your Shopping Cart</h2>
          <p className="section-subtitle">
            Manage your selected items and review your total.
          </p>
        </div>
        {cartItems.length > 0 && (
          <button className="btn btn-outline-danger" onClick={handleClear}>
            🗑️ Clear All
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart-state">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is currently empty</h3>
          <p>Browse the available products above and add items to your cart.</p>
        </div>
      ) : (
        <div className="cart-content-wrapper">
          <div className="cart-items-table-wrapper">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product Details</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => {
                  const subtotal = item.price * item.quantity;

                  return (
                    <tr key={item.id} className="cart-row">
                      <td className="product-info-cell">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-meta">
                          <span className="cart-item-id">ID: #{item.id}</span>
                          <span className="cart-item-desc">{item.description}</span>
                        </div>
                        <div className="catalogs-wrapper cart-catalogs">
                          {item.catalogs &&
                            item.catalogs.map((cat, idx) => (
                              <span key={idx} className="catalog-tag mini">
                                {cat}
                              </span>
                            ))}
                        </div>
                      </td>
                      <td className="price-cell">${item.price.toFixed(2)}</td>
                      <td className="quantity-cell">
                        <div className="qty-input-group cart-qty-group">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => handleDecreaseQuantity(item)}
                            title="Decrease quantity"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleCustomQuantityChange(item.id, e.target.value)
                            }
                            className="qty-input"
                          />
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => handleIncreaseQuantity(item)}
                            title="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="subtotal-cell">${subtotal.toFixed(2)}</td>
                      <td className="action-cell">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemove(item.id)}
                          title="Delete from Cart"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cart Summary Card */}
          <div className="cart-summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Total Unique Products:</span>
              <strong>{cartItems.length}</strong>
            </div>
            <div className="summary-row">
              <span>Total Items Count:</span>
              <strong>{totalQuantity}</strong>
            </div>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Shipping:</span>
              <span className="free-shipping">FREE</span>
            </div>
            <hr className="summary-divider" />
            <div className="summary-row total-row">
              <span>Total Amount:</span>
              <span className="grand-total">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-success btn-checkout"
              onClick={() =>
                alert(
                  `Thank you for your order! Total amount: $${totalPrice.toFixed(
                    2
                  )} for ${totalQuantity} items.`
                )
              }
            >
              💳 Proceed to Checkout (${totalPrice.toFixed(2)})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
