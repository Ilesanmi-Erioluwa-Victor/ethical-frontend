import React, { useEffect, useRef } from "react";

const NetworkTopology: React.FC = () => {
  const topologyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    drawConnections();
  }, []);

  const drawConnections = (): void => {
    const topology = topologyRef.current;
    if (!topology) return;

    const existingConnections = topology.querySelectorAll(".connection");
    existingConnections.forEach((conn) => conn.remove());

    const nodes = topology.querySelectorAll(".node");
    const connections = [
      { from: 4, to: 1 }, // Attacker to Router
      { from: 1, to: 2 }, // Router to Firewall
      { from: 2, to: 0 }, // Firewall to Server
      { from: 2, to: 3 }, // Firewall to Workstation
    ];

    connections.forEach((conn) => {
      const fromNode = nodes[conn.from];
      const toNode = nodes[conn.to];

      const fromRect = fromNode.getBoundingClientRect();
      const toRect = toNode.getBoundingClientRect();

      const fromX =
        fromRect.left +
        fromRect.width / 2 -
        topology.getBoundingClientRect().left;
      const fromY =
        fromRect.top +
        fromRect.height / 2 -
        topology.getBoundingClientRect().top;
      const toX =
        toRect.left + toRect.width / 2 - topology.getBoundingClientRect().left;
      const toY =
        toRect.top + toRect.height / 2 - topology.getBoundingClientRect().top;

      const length = Math.sqrt(
        Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2)
      );
      const angle = (Math.atan2(toY - fromY, toX - fromX) * 180) / Math.PI;

      const connection = document.createElement("div");
      connection.className = "connection";
      connection.style.width = `${length}px`;
      connection.style.left = `${fromX}px`;
      connection.style.top = `${fromY}px`;
      connection.style.transform = `rotate(${angle}deg)`;

      topology.appendChild(connection);
    });
  };

  return (
    <div className="network-topology" ref={topologyRef}>
      <div className="node server" title="Web Server">
        <i className="fas fa-server"></i>
      </div>
      <div className="node router" title="Router">
        <i className="fas fa-route"></i>
      </div>
      <div className="node firewall" title="Firewall">
        <i className="fas fa-fire"></i>
      </div>
      <div className="node workstation" title="Workstation">
        <i className="fas fa-laptop"></i>
      </div>
      <div className="node attacker" title="Attacker">
        <i className="fas fa-mask"></i>
      </div>
    </div>
  );
};

export default NetworkTopology;
