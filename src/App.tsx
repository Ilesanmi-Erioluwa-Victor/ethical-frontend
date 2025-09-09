import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import NetworkTopology from "./components/Dashboard/NetworkTopology";
import AttackControls from "./components/Dashboard/AttackControls";
import Countermeasures from "./components/Dashboard/Countermeasures";
import AttackLog from "./components/Dashboard/AttackLog";
import ToolInterface from "./components/Dashboard/ToolInterface";
import { scanAPI } from "./services/api";
import "./index.css";
import type { ScanResult } from "./types";

const Dashboard: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [serverStatus, setServerStatus] = useState<string>("online");
  const [firewallStatus, setFirewallStatus] = useState<string>("online");
  const [workstationStatus, setWorkstationStatus] = useState<string>("online");
  const [scanResults, setScanResults] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  useEffect(() => {
    setLogs([
      "System initialized. No attacks detected.",
      "Network simulation initialized with 5 nodes",
      "Firewall is active with default rules",
      "Web server is running on port 80 and 443",
      "Workstation connected to network",
      "Attacker node connected to external network",
    ]);
  }, []);

  const simulateAttack = async (type: string): Promise<void> => {
    let message = "";
    let targetStatus: React.Dispatch<React.SetStateAction<string>> | null =
      null;

    switch (type) {
      case "dos":
        message = "Denial of Service attack launched against web server";
        targetStatus = setServerStatus;
        break;
      case "phishing":
        message = "Phishing email sent to workstation user";
        targetStatus = setWorkstationStatus;
        break;
      case "sql":
        message = "SQL injection attempt detected on web server";
        targetStatus = setServerStatus;
        break;
      case "xss":
        message = "Cross-site scripting attack attempted";
        targetStatus = setServerStatus;
        break;
      case "scan":
        message = "Port scanning detected from attacker";
        targetStatus = setFirewallStatus;
        break;
      case "mitm":
        message = "Man-in-the-middle attack attempted";
        targetStatus = setFirewallStatus;
        break;
      default:
        break;
    }

    const newLog = `${new Date().toLocaleTimeString()}: ${message}`;
    setLogs((prevLogs) => [...prevLogs, newLog]);

    if (targetStatus && type !== "scan") {
      targetStatus("scanning");

      setTimeout(() => {
        if (Math.random() > 0.67) {
          targetStatus!("offline");
          const compromisedLog = `${new Date().toLocaleTimeString()}: System compromised!`;
          setLogs((prevLogs) => [...prevLogs, compromisedLog]);
        } else {
          targetStatus!("online");
          const resistedEntry = `${new Date().toLocaleTimeString()}: Attack resisted!`;
          setLogs((prevLogs) => [...prevLogs, resistedEntry]);
        }
      }, 2000);
    }
  };

  const handleToolScan = async (
    tool: string,
    target: string
  ): Promise<void> => {
    setIsScanning(true);
    setScanResults(null);

    const message = `${tool} scan initiated on ${target}`;
    const newLog = `${new Date().toLocaleTimeString()}: ${message}`;
    setLogs((prevLogs) => [...prevLogs, newLog]);

    try {
      let data: ScanResult;
      switch (tool) {
        case "nmap":
          data = await scanAPI.nmapScan(target);
          break;
        case "sqlmap":
          data = await scanAPI.sqlmapScan(target);
          break;
        default:
          data = await scanAPI.toolScan(tool, target);
      }

      setScanResults(data);
      const successLog = `${new Date().toLocaleTimeString()}: ${tool} scan completed on ${target}`;
      setLogs((prevLogs) => [...prevLogs, successLog]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      const errorLog = `${new Date().toLocaleTimeString()}: ${tool} scan failed - ${errorMessage}`;
      setLogs((prevLogs) => [...prevLogs, errorLog]);
    } finally {
      setIsScanning(false);
    }
  };

  const activateCountermeasure = (measure: string): void => {
    let message = "";

    switch (measure) {
      case "enableFirewall":
        message = "Firewall rules updated and strengthened";
        setFirewallStatus("online");
        break;
      case "enableIds":
        message = "Intrusion Detection System enabled";
        break;
      case "patchSystem":
        message = "System patches applied to servers and workstations";
        setServerStatus("online");
        setWorkstationStatus("online");
        break;
      case "ssl":
        message = "SSL encryption enabled for all communications";
        break;
      case "backup":
        message = "Critical data backup completed";
        break;
      case "training":
        message = "User security training initiated";
        break;
      default:
        break;
    }

    const newLog = `${new Date().toLocaleTimeString()}: ${message}`;
    setLogs((prevLogs) => [...prevLogs, newLog]);
  };

  return (
    <div className="cyber-security-app">
      <Header />

      <div className="container">
        <section className="hero">
          <h1>Cyber Attack & Defense Simulator</h1>
          <p>
            Explore common cyber attacks and their countermeasures in a safe,
            educational environment.
          </p>
        </section>

        <div className="dashboard">
          <div className="card">
            <h2>
              <i className="fas fa-project-diagram"></i> Network Topology
            </h2>
            <NetworkTopology />
          </div>

          <div className="card">
            <h2>
              <i className="fas fa-brain"></i> Attack Simulation
            </h2>
            <AttackControls onAttack={simulateAttack} isScanning={isScanning} />
            <div className="status-indicators">
              <div className="status">
                <div className={`status-dot ${serverStatus}`}></div>
                <span>Web Server</span>
              </div>
              <div className="status">
                <div className={`status-dot ${firewallStatus}`}></div>
                <span>Firewall</span>
              </div>
              <div className="status">
                <div className={`status-dot ${workstationStatus}`}></div>
                <span>Workstation</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>
              <i className="fas fa-shield-alt"></i> Countermeasures
            </h2>
            <Countermeasures onCountermeasure={activateCountermeasure} />
          </div>

          <div className="card">
            <h2>
              <i className="fas fa-clipboard-list"></i> Attack Log
            </h2>
            <AttackLog logs={logs} />
          </div>
        </div>

        <div className="card">
          <h2>
            <i className="fas fa-tools"></i> Ethical Hacking Tools
          </h2>
          <ToolInterface
            onScan={handleToolScan}
            isScanning={isScanning}
            scanResults={scanResults}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [isRegistering, setIsRegistering] = useState<boolean>(false);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return isRegistering ? (
      <Register onSwitchToLogin={() => setIsRegistering(false)} />
    ) : (
      <Login onSwitchToRegister={() => setIsRegistering(true)} />
    );
  }

  return <Dashboard />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
