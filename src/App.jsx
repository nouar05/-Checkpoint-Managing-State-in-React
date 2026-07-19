import React from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import "./App.css";

// Provide your first name here. Leave it as an empty string to see the
// fallback "Hello, there!" greeting (and no personal image) instead.
const firstName = "";

function App() {
  return (
    <div className="app-background">
      <Container className="d-flex flex-column align-items-center justify-content-center app-container">
        <Card className="product-card shadow-lg">
          <div className="product-image-wrapper">
            <Image />
          </div>
          <Card.Body>
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <div className="greeting-box">
          {firstName ? (
            <>
              <h2 className="greeting-text">Hello, {firstName}!</h2>
            </>
          ) : (
            <h2 className="greeting-text">Hello, there!</h2>
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
