import React, { useState, useEffect } from "react";
import scpData from "./scpdata.json";
import "./index.css";

function App() {
  const [scps, setScps] = useState([]);

  useEffect(() => {
    setScps(Object.values(scpData));
  }, []);

  return (
    <div className="app">
      <h1>SCP Foundation Catalog</h1>
      <div className="scp-container">
        {scps.map((scp, index) => (
          <div className="scp-card" key={index}>
            <img src={`/` + scp.Image} alt={scp.Item} className="scp-image" />
            <h2>{scp.Item}</h2>
            <p><strong>Object Class:</strong> {scp.ObjectClass}</p>
            <p><strong>Containment:</strong> {scp.SpecialContainmentProcedures}</p>
            <p><strong>Description:</strong> {scp.Description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
