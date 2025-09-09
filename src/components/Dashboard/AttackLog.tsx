import React from "react";

interface AttackLogProps {
  logs: string[];
}

const AttackLog: React.FC<AttackLogProps> = ({ logs }) => {
  const getIcon = (log: string): string => {
    if (log.includes("compromised")) return "skull-crossbones";
    if (log.includes("resisted")) return "shield-alt";
    if (log.includes("initialized")) return "info-circle";
    return "exclamation-triangle";
  };

  return (
    <div className="attack-log">
      {logs.map((log, index) => (
        <div key={index} className="log-entry">
          <i className={`fas fa-${getIcon(log)}`}></i>
          <span>{log}</span>
        </div>
      ))}
    </div>
  );
};

export default AttackLog;
