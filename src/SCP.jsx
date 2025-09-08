import React from "react";

function SCP({ selectedSCP }) {
  return (
    <div className="scp-card">
      <h2>{selectedSCP.item}</h2>
      <h3>Object Class: <span>{selectedSCP.class}</span></h3>
      <p><strong>Containment:</strong> {selectedSCP.containment}</p>
      <p><strong>Description:</strong> {selectedSCP.desc}</p>
    </div>
  );
}

export default SCP;
 