import React from "react";

interface CountermeasuresProps {
  onCountermeasure: (measure: string) => void;
}

const Countermeasures: React.FC<CountermeasuresProps> = ({
  onCountermeasure,
}) => {
  const measures = [
    { id: "enableFirewall", label: "Enable Firewall", icon: "fire" },
    { id: "enableIds", label: "Enable IDS", icon: "bell" },
    { id: "patchSystem", label: "Patch System", icon: "wrench" },
    { id: "ssl", label: "Enable SSL", icon: "lock" },
    { id: "backup", label: "Data Backup", icon: "save" },
    { id: "training", label: "User Training", icon: "graduation-cap" },
  ];

  return (
    <div className="counter-measures">
      {measures.map((measure) => (
        <button
          key={measure.id}
          className="btn counter-btn"
          onClick={() => onCountermeasure(measure.id)}
        >
          <i className={`fas fa-${measure.icon}`}></i> {measure.label}
        </button>
      ))}
    </div>
  );
};

export default Countermeasures;
