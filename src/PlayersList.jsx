import React from "react";
import Player from "./Player";
import players from "./players";

function PlayersList() {
  const containerStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: "2rem",
  };

  return (
    <div style={containerStyle}>
      {players.map((player, index) => (
        // Spread operator passes each attribute as a separate prop
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
