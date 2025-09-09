import React from "react";

interface AttackControlsProps {
  onAttack: (type: string) => void;
  isScanning: boolean;
}

const AttackControls: React.FC<AttackControlsProps> = ({
  onAttack,
  isScanning,
}) => {
  const attacks = [
    { id: "dos", label: "DoS Attack", icon: "bomb" },
    { id: "phishing", label: "Phishing", icon: "fish" },
    { id: "sql", label: "SQL Injection", icon: "database" },
    { id: "xss", label: "XSS Attack", icon: "code" },
    { id: "scan", label: "Port Scan", icon: "search" },
    { id: "mitm", label: "Man-in-the-Middle", icon: "user-secret" },
  ];

  return (
    <div className="attack-controls">
      {attacks.map((attack) => (
        <button
          key={attack.id}
          className={`btn btn-danger ${
            attack.id === "scan" ? "btn-warning" : ""
          }`}
          onClick={() => onAttack(attack.id)}
          disabled={isScanning && attack.id === "scan"}
        >
          <i className={`fas fa-${attack.icon}`}></i> {attack.label}
        </button>
      ))}
    </div>
  );
};

export default AttackControls;
