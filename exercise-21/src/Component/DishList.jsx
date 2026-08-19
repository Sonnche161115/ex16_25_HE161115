import React from 'react';
import { Link } from 'react-router-dom';
import dishes from '../data/dishes';

const DishList = () => {
  return (
    <div className="card">
      <div className="section-header">
        <h1>Dishes Menu</h1>
        <p className="subtitle">Click on a dish ID or dish card to explore full ingredients and details.</p>
      </div>

      <div className="dishes-grid">
        {dishes.map((dish) => (
          <div key={dish.id} className="dish-card">
            <div className="dish-image-wrapper">
              <img src={dish.image} alt={dish.name} className="dish-img" />
              {dish.featured && <span className="badge featured-badge">Featured</span>}
              {dish.label && <span className="badge label-badge">{dish.label}</span>}
            </div>

            <div className="dish-card-body">
              <div className="dish-card-header">
                <Link to={`/dishes/${dish.id}`} className="id-pill" title={`View Dish #${dish.id}`}>
                  ID: #{dish.id}
                </Link>
                <span className="dish-price">${dish.price}</span>
              </div>

              <h2 className="dish-name">
                <Link to={`/dishes/${dish.id}`}>{dish.name}</Link>
              </h2>
              <span className="dish-category">{dish.category.toUpperCase()}</span>
              <p className="dish-desc">{dish.description.length > 100 ? `${dish.description.substring(0, 100)}...` : dish.description}</p>
            </div>

            <div className="dish-card-footer">
              <Link to={`/dishes/${dish.id}`} className="btn btn-block btn-primary">
                View Dish Details (#{dish.id}) &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-subtitle" style={{ marginTop: '2.5rem' }}>Dish Overview Table</h2>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Dish ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Featured</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {dishes.map((dish) => (
              <tr key={dish.id}>
                <td>
                  <Link to={`/dishes/${dish.id}`} className="id-pill">
                    ID: {dish.id}
                  </Link>
                </td>
                <td><strong>{dish.name}</strong></td>
                <td><span className="category-tag">{dish.category}</span></td>
                <td>${dish.price}</td>
                <td>{dish.featured ? 'Yes' : 'No'}</td>
                <td>
                  <Link to={`/dishes/${dish.id}`} className="btn btn-sm btn-primary">
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DishList;
