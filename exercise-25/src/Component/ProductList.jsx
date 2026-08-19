import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardSubtitle,
  CardText,
  Button,
  Badge,
  Spinner,
  Alert,
} from 'reactstrap';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.products);
  const [addedItemMessage, setAddedItemMessage] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setAddedItemMessage(`"${product.name}" added to cart!`);
    setTimeout(() => {
      setAddedItemMessage(null);
    }, 2500);
  };

  if (status === 'loading') {
    return (
      <Container className="text-center py-5">
        <Spinner color="primary" style={{ width: '3rem', height: '3rem' }} />
        <p className="mt-3 text-muted fs-5">Loading products...</p>
      </Container>
    );
  }

  if (status === 'failed') {
    return (
      <Container className="py-4">
        <Alert color="danger">
          <h4 className="alert-heading">Error Loading Products</h4>
          <p>{error || 'An unexpected error occurred.'}</p>
          <Button color="danger" outline onClick={() => dispatch(fetchProducts())}>
            Try Again
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Our Products</h2>
          <p className="text-muted mb-0">Browse and add items to your shopping cart</p>
        </div>
        <Link to="/add-product" className="btn btn-outline-primary">
          + Add New Product
        </Link>
      </div>

      {addedItemMessage && (
        <Alert color="success" className="d-flex align-items-center justify-content-between">
          <span>
            <strong>Success:</strong> {addedItemMessage}
          </span>
          <Link to="/cart" className="alert-link text-decoration-none">
            View Cart &rarr;
          </Link>
        </Alert>
      )}

      {products.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted fs-5">No products available.</p>
          <Link to="/add-product" className="btn btn-primary">
            Create the first product
          </Link>
        </div>
      ) : (
        <Row>
          {products.map((product) => (
            <Col key={product.id} sm="6" md="4" lg="3" className="mb-4 d-flex align-items-stretch">
              <Card className="w-100 shadow-sm border-0 d-flex flex-column">
                <div
                  className="bg-light d-flex align-items-center justify-content-center border-bottom"
                  style={{ height: '140px' }}
                >
                  <span style={{ fontSize: '3rem' }}>📦</span>
                </div>
                <CardBody className="d-flex flex-column">
                  <div className="mb-2">
                    {product.catalogs &&
                      product.catalogs.map((catalog, index) => (
                        <Badge
                          key={index}
                          color="info"
                          pill
                          className="me-1 mb-1 text-dark"
                          style={{ fontSize: '0.7rem' }}
                        >
                          {catalog}
                        </Badge>
                      ))}
                  </div>
                  <CardTitle tag="h5" className="fw-bold mb-1">
                    {product.name}
                  </CardTitle>
                  <CardSubtitle tag="h6" className="text-primary fw-bold mb-2">
                    ${parseFloat(product.price).toFixed(2)}
                  </CardSubtitle>
                  <CardText className="text-muted small flex-grow-1">
                    {product.description}
                  </CardText>
                  <Button
                    color="primary"
                    className="w-100 mt-2"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default ProductList;
