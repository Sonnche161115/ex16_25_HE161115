import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProductAsync, resetAddStatus } from '../redux/productSlice';
import {
  Container,
  Card,
  CardHeader,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Spinner,
  Alert,
  FormText,
} from 'reactstrap';

const ProductForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { addStatus, error } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    description: '',
    catalogs: '',
  });

  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (addStatus === 'succeeded') {
      dispatch(resetAddStatus());
      navigate('/products');
    }
  }, [addStatus, navigate, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    const { name, price, description, catalogs } = formData;

    if (!name.trim()) {
      setValidationError('Product Name is required.');
      return;
    }

    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      setValidationError('Please provide a valid positive price.');
      return;
    }

    if (!description.trim()) {
      setValidationError('Product description is required.');
      return;
    }

    const catalogsArray = catalogs
      .split(',')
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    if (catalogsArray.length === 0) {
      setValidationError('Please enter at least one catalog/category.');
      return;
    }

    const productPayload = {
      id: formData.id.trim() || Date.now().toString(),
      name: name.trim(),
      price: parseFloat(price),
      description: description.trim(),
      catalogs: catalogsArray,
    };

    dispatch(addProductAsync(productPayload));
  };

  return (
    <Container className="py-4" style={{ maxWidth: '650px' }}>
      <Card className="shadow-sm border-0">
        <CardHeader className="bg-primary text-white py-3">
          <h4 className="mb-0 fw-bold">Add New Product</h4>
        </CardHeader>
        <CardBody className="p-4">
          {validationError && (
            <Alert color="danger" toggle={() => setValidationError('')}>
              {validationError}
            </Alert>
          )}

          {addStatus === 'failed' && (
            <Alert color="danger">
              {error || 'Failed to add product. Please try again.'}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <FormGroup className="mb-3">
              <Label for="id" className="fw-semibold">
                Product ID <span className="text-muted fw-normal">(Optional)</span>
              </Label>
              <Input
                id="id"
                name="id"
                placeholder="Leave blank to auto-generate"
                value={formData.id}
                onChange={handleChange}
              />
              <FormText>If left empty, a unique ID will be auto-generated.</FormText>
            </FormGroup>

            <FormGroup className="mb-3">
              <Label for="name" className="fw-semibold">
                Product Name <span className="text-danger">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g. Wireless Noise Canceling Headphones"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup className="mb-3">
              <Label for="price" className="fw-semibold">
                Price ($) <span className="text-danger">*</span>
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="e.g. 49.99"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup className="mb-3">
              <Label for="description" className="fw-semibold">
                Description <span className="text-danger">*</span>
              </Label>
              <Input
                id="description"
                name="description"
                type="textarea"
                rows="3"
                placeholder="Brief description of the product"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup className="mb-4">
              <Label for="catalogs" className="fw-semibold">
                Catalogs / Categories <span className="text-danger">*</span>
              </Label>
              <Input
                id="catalogs"
                name="catalogs"
                placeholder="e.g. electronics, audio, accessories (comma separated)"
                value={formData.catalogs}
                onChange={handleChange}
                required
              />
              <FormText>Separate multiple catalogs with commas.</FormText>
            </FormGroup>

            <div className="d-flex justify-content-end gap-2">
              <Button
                type="button"
                color="secondary"
                outline
                onClick={() => navigate('/products')}
                disabled={addStatus === 'loading'}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                color="primary"
                className="px-4 fw-bold"
                disabled={addStatus === 'loading'}
              >
                {addStatus === 'loading' ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Saving...
                  </>
                ) : (
                  'Add Product'
                )}
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
};

export default ProductForm;
