import React, { useState, useEffect } from "react";
import { scanAPI } from "../../services/api";
import type { ScanResult, Tool } from "../../types";

interface ToolInterfaceProps {
  onScan: (tool: string, target: string) => void;
  isScanning: boolean;
  scanResults: ScanResult | null;
}

const ToolInterface: React.FC<ToolInterfaceProps> = ({
  onScan,
  isScanning,
  scanResults,
}) => {
  const [target, setTarget] = useState<string>("example.com");
  const [selectedTool, setSelectedTool] = useState<string>("nmap");
  const [tools, setTools] = useState<Tool[]>([]);

  useEffect(() => {
    loadTools();
  }, []);

  const loadTools = async (): Promise<void> => {
    try {
      const data = await scanAPI.getTools();
      setTools(data.tools);
    } catch (error) {
      console.error("Failed to load tools:", error);
    }
  };

  const handleScan = (): void => {
    onScan(selectedTool, target);
  };

  return (
    <div className="tool-interface">
      <div className="tool-selection">
        <h3>
          <i className="fas fa-tools"></i> Select Security Tool
        </h3>
        <div className="tools-grid">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className={`tool-card ${
                selectedTool === tool.id ? "selected" : ""
              }`}
              onClick={() => setSelectedTool(tool.id)}
            >
              <h4>{tool.name}</h4>
              <p>{tool.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="target-input">
        <h3>
          <i className="fas fa-bullseye"></i> Target
        </h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter target URL or IP address"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            disabled={isScanning}
          />
          <button
            onClick={handleScan}
            disabled={isScanning}
            className={isScanning ? "scanning" : ""}
          >
            {isScanning ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Scanning...
              </>
            ) : (
              <>
                <i className="fas fa-play"></i> Start Scan
              </>
            )}
          </button>
        </div>
        <p className="disclaimer">
          <i className="fas fa-info-circle"></i> For educational purposes only.
          Scans are simulated in production environment.
        </p>
      </div>

      {isScanning && (
        <div className="scan-progress">
          <div className="progress-bar">
            <div className="progress"></div>
          </div>
          <p>
            <i className="fas fa-sync fa-spin"></i> Scan in progress...
          </p>
        </div>
      )}

      {scanResults && (
        <div className="scan-results">
          <h3>
            <i className="fas fa-file-alt"></i> Scan Results
          </h3>
          <div className="results-content">
            <pre>{scanResults.output}</pre>
            {scanResults.simulated && (
              <div className="simulation-notice">
                <i className="fas fa-vial"></i> Simulation Mode - Educational
                Results Only
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolInterface;
