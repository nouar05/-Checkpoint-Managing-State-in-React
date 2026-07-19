import React from "react";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "1.5rem" }}>
        Player Roster
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;
