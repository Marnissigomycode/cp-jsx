import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Name from './components/Name.jsx';
import Price from './components/Price.jsx';
import Description from './components/Description.jsx';
import ImageCmp from './components/Image.jsx';
import product from './product';

// Provide your first name here. Leave as empty string to see the default greeting.
const firstName = 'Alex';

export default function App() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow-sm product-card">
            <Row className="g-0">
              <Col md={5} className="p-3">
                <ImageCmp />
              </Col>
              <Col md={7} className="p-3 d-flex flex-column">
                <Card.Body>
                  <Name />
                  <Price />
                  <Description />
                </Card.Body>
                <Card.Footer className="bg-transparent border-0 mt-auto">
                  <small className="text-muted">Available now — free shipping</small>
                </Card.Footer>
              </Col>
            </Row>
          </Card>

          <div className="mt-4 greeting text-center">
            {firstName ? (
              <>
                <h5>Hello, {firstName}!</h5>
                <img
                  src={product.image}
                  alt="avatar"
                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 40, marginTop: 10 }}
                />
              </>
            ) : (
              <h5>Hello, there!</h5>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}
