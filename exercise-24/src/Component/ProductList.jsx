import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, updateCart, removeFromCart } from '../redux/cartSlice';
import { products } from '../data/products';

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Local state for product quantities before adding to cart
  const [quantities, setQuantities] = useState({});
  const [selectedCatalog, setSelectedCatalog] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Extract all unique catalogs
  const allCatalogs = ['All', ...new Set(products.flatMap((p) => p.catalogs || []))];

  // Filtered products based on search and catalog filter
  const filteredProducts = products.filter((product) => {
    const matchesCatalog =
      selectedCatalog === 'All' || (product.catalogs && product.catalogs.includes(selectedCatalog));
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCatalog && matchesSearch;
  });

  const getProductQuantityInput = (id) => quantities[id] || 1;

  const handleQuantityInputChange = (id, value) => {
    const val = Math.max(1, parseInt(value, 10) || 1);
    setQuantities((prev) => ({ ...prev, [id]: val }));
  };

  const handleAddToCart = (product) => {
    const qty = getProductQuantityInput(product.id);
    dispatch(addToCart({ ...product, quantity: qty }));
  };

  const handleUpdateCart = (id, newQty) => {
    dispatch(updateCart({ id, quantity: newQty }));
  };

  const handleDeleteFromCart = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="product-list-container">
      <div className="section-header">
        <div>
          <h2>Available Products</h2>
          <p className="section-subtitle">Explore our catalog and add items to your shopping cart.</p>
        </div>
        <span className="product-count-badge">{filteredProducts.length} Products</span>
      </div>

      {/* Filter and Search Controls */}
      <div className="filter-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="catalog-filters">
          <span className="filter-label">Category:</span>
          {allCatalogs.map((cat) => (
            <button
              key={cat}
              className={`catalog-pill ${selectedCatalog === cat ? 'active' : ''}`}
              onClick={() => setSelectedCatalog(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const cartItem = cartItems.find((item) => item.id === product.id);
            const isInCart = Boolean(cartItem);
            const inputQty = getProductQuantityInput(product.id);

            return (
              <div key={product.id} className={`product-card ${isInCart ? 'in-cart-card' : ''}`}>
                <div className="card-top">
                  <span className="product-id-badge">ID: #{product.id}</span>
                  {isInCart && (
                    <span className="in-cart-badge">
                      ✓ In Cart ({cartItem.quantity})
                    </span>
                  )}
                </div>

                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="catalogs-wrapper">
                  {product.catalogs &&
                    product.catalogs.map((cat, idx) => (
                      <span key={idx} className="catalog-tag">
                        🏷️ {cat}
                      </span>
                    ))}
                </div>

                <div className="product-price-row">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                </div>

                <div className="product-actions-section">
                  {/* Quantity selector */}
                  <div className="quantity-controls">
                    <label htmlFor={`qty-${product.id}`} className="qty-label">
                      Qty:
                    </label>
                    <div className="qty-input-group">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => handleQuantityInputChange(product.id, inputQty - 1)}
                        disabled={inputQty <= 1}
                      >
                        -
                      </button>
                      <input
                        id={`qty-${product.id}`}
                        type="number"
                        min="1"
                        value={inputQty}
                        onChange={(e) => handleQuantityInputChange(product.id, e.target.value)}
                        className="qty-input"
                      />
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => handleQuantityInputChange(product.id, inputQty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="button-group">
                    <button
                      className="btn btn-primary btn-add"
                      onClick={() => handleAddToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>

                    {isInCart && (
                      <>
                        <button
                          className="btn btn-secondary btn-update"
                          onClick={() => handleUpdateCart(product.id, inputQty)}
                          title="Set cart quantity to input value"
                        >
                          🔄 Update Cart
                        </button>
                        <button
                          className="btn btn-danger btn-delete"
                          onClick={() => handleDeleteFromCart(product.id)}
                          title="Remove this item from cart"
                        >
                          🗑️ Delete from Cart
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductList;
