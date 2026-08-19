import React from 'react';
import { useParams, Link } from 'react-router-dom';
import dishes from '../data/dishes';

const DishDetail = () => {
  const { id } = useParams();
  const dishId = parseInt(id, 10);
  const dish = dishes.find((d) => d.id === dishId);

  if (!dish) {
    return (
      <div className="card text-center">
        <div className="error-box">
          <h2>Dish Not Found</h2>
          <p>No dish exists with Resource ID: <code>{id}</code></p>
          <Link to="/dishes" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            &larr; Back to Dishes Menu
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = dishes.findIndex((d) => d.id === dishId);

  return (
    <div className="card detail-container">
      <div className="detail-header">
        <Link to="/dishes" className="back-link">
          &larr; Back to Dishes Menu
        </Link>
        <span className="id-pill large">Dish Resource ID: {id}</span>
      </div>

      <div className="dish-detail-layout">
        <div className="dish-detail-image-section">
          <img src={dish.image} alt={dish.name} className="dish-detail-img" />
          <div className="dish-tags">
            <span className="category-tag large">{dish.category.toUpperCase()}</span>
            {dish.label && <span className="badge label-badge large">{dish.label}</span>}
            {dish.featured && <span className="badge featured-badge large">Featured</span>}
          </div>
        </div>

        <div className="dish-detail-info-section">
          <div className="dish-title-row">
            <h1 className="dish-title">{dish.name}</h1>
            <span className="dish-price-large">${dish.price}</span>
          </div>

          <p className="dish-description-full">{dish.description}</p>

          <div className="dish-specs-card">
            <h3>Dish Metadata & Resource Attributes</h3>
            <div className="info-item">
              <span className="info-label">Resource ID (useParams):</span>
              <span className="info-value"><code>{id}</code></span>
            </div>
            <div className="info-item">
              <span className="info-label">Category:</span>
              <span className="info-value">{dish.category}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Label:</span>
              <span className="info-value">{dish.label || 'None'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Price:</span>
              <span className="info-value">${dish.price}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Featured Item:</span>
              <span className="info-value">{dish.featured ? 'Yes (Chef Special)' : 'No'}</span>
            </div>
          </div>

          <div className="navigation-buttons">
            {currentIndex > 0 && (
              <Link to={`/dishes/${dishes[currentIndex - 1].id}`} className="btn btn-secondary">
                &larr; Previous Dish (#{dishes[currentIndex - 1].id})
              </Link>
            )}
            {currentIndex < dishes.length - 1 && (
              <Link to={`/dishes/${dishes[currentIndex + 1].id}`} className="btn btn-secondary">
                Next Dish (#{dishes[currentIndex + 1].id}) &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetail;
