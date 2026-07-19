import React from "react";
import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  // Inline styling for the card
  const cardStyle = {
    width: "18rem",
    margin: "1rem",
    borderRadius: "16px",
    overflow: "hidden",
    border: "none",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
    transition: "transform 0.25s ease",
  };

  const imageStyle = {
    height: "260px",
    objectFit: "cover",
  };

  const badgeStyle = {
    display: "inline-block",
    backgroundColor: "#1d3557",
    color: "#fff",
    borderRadius: "50%",
    width: "42px",
    height: "42px",
    lineHeight: "42px",
    textAlign: "center",
    fontWeight: "bold",
    float: "right",
  };

  return (
    <Card style={cardStyle} className="player-card">
      <Card.Img variant="top" src={image} alt={name} style={imageStyle} />
      <Card.Body>
        <span style={badgeStyle}>#{jerseyNumber}</span>
        <Card.Title>{name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{team}</Card.Subtitle>
        <Card.Text>
          Nationality: {nationality}
          <br />
          Age: {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Default props in case any attribute isn't passed in
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/300x260?text=No+Image",
};

export default Player;
