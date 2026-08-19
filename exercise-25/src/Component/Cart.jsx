import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalCount,
} from '../redux/cartSlice';
import {
  Container,
  Table,
  Button,
  Card,
  CardBody,
  Row,
  Col,
  Badge,
  ButtonGroup,
} from 'reactstrap';
import { Link } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalPrice = useSelector(selectCartTotalPrice);
  const totalCount = useSelector(selectCartTotalCount);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart());
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="p-5 bg-light rounded-3 shadow-sm">
          <div style={{ fontSize: '4rem' }}>🛒</div>
          <h3 className="fw-bold mt-3">Your Cart is Empty</h3>
          <p className="text-muted">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/products" className="btn btn-primary btn-lg mt-2">
            Start Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Shopping Cart</h2>
          <p className="text-muted mb-0">
            You have {totalCount} {totalCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Button color="outline-danger" size="sm" onClick={handleClear}>
          Clear Cart
        </Button>
      </div>

      <Row>
        <Col lg="8" className="mb-4">
          <Card className="shadow-sm border-0">
            <CardBody className="p-0">
              <Table responsive hover className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" style={{ width: '40%' }}>
                      Product
                    </th>
                    <th scope="col">Price</th>
                    <th scope="col" style={{ width: '20%' }}>
                      Quantity
                    </th>
                    <th scope="col">Subtotal</th>
                    <th scope="col" className="text-end">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="fw-bold">{item.name}</div>
                        <div className="small text-muted">{item.description}</div>
                        <div>
                          {item.catalogs &&
                            item.catalogs.map((cat, idx) => (
                              <Badge
                                key={idx}
                                color="secondary"
                                pill
                                className="me-1"
                                style={{ fontSize: '0.65rem' }}
                              >
                                {cat}
                              </Badge>
                            ))}
                        </div>
                      </td>
                      <td>${parseFloat(item.price).toFixed(2)}</td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button
                            color="secondary"
                            outline
                            onClick={() => handleDecrement(item)}
                          >
                            -
                          </Button>
                          <Button color="light" disabled className="px-3 text-dark fw-bold">
                            {item.quantity}
                          </Button>
                          <Button
                            color="secondary"
                            outline
                            onClick={() => handleIncrement(item)}
                          >
                            +
                          </Button>
                        </ButtonGroup>
                      </td>
                      <td className="fw-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                      <td className="text-end">
                        <Button
                          color="danger"
                          size="sm"
                          outline
                          onClick={() => handleRemove(item.id)}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </CardBody>
          </Card>
        </Col>

        <Col lg="4">
          <Card className="shadow-sm border-0 mb-3">
            <CardBody>
              <h5 className="fw-bold border-bottom pb-2 mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total Items:</span>
                <span className="fw-semibold">{totalCount}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Subtotal:</span>
                <span className="fw-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 border-top pt-2">
                <span className="fs-5 fw-bold">Total:</span>
                <span className="fs-5 fw-bold text-primary">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <Button
                color="success"
                size="lg"
                className="w-100 mb-2 fw-bold"
                onClick={() => alert('Order placed successfully! (Simulation)')}
              >
                Proceed to Checkout
              </Button>
              <Link to="/products" className="btn btn-outline-secondary w-100">
                &larr; Continue Shopping
              </Link>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
