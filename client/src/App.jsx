import useWebSocket from "./hooks/useWebSocket";
import Canvas from "./hooks/Components/Canvas";
import Chat from "./hooks/Components/chat";
import ColorPalette from "./hooks/Components/ColorPalette";
import { useState } from "react";
import Login from "./hooks/Components/login";

function App() {
  const [username, setUsername] = useState(null);
  const { pixels, messages, isConnected, sendDraw, sendChat } = useWebSocket(
    "ws://localhost:8080"
  );
  const [selectedColor, setSelectedColor] = useState("#000000");

  const handleDraw = (x, y) => {
    sendDraw(x, y, selectedColor);
  };
  const handleLogin = (pseudo) => {
    setUsername(pseudo);
  };

  if (!username) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "30px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        maxWidth: "600px",
        width: "100%",
        border: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "1.5em",
            color: "#2c3e50",
            fontWeight: "600",
            letterSpacing: "-0.02em",
          }}
        >
          Pixel War
        </h1>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: isConnected ? "#10b981" : "#6b7280",
            }}
          ></div>
          <span
            style={{
              fontSize: "0.85em",
              color: "#6b7280",
              fontWeight: "500",
            }}
          >
            {isConnected ? "Connecté" : "Déconnecté"}
          </span>
        </div>
      </div>

      <ColorPalette
        onColorSelect={setSelectedColor}
        selectedColor={selectedColor}
      />
      <Canvas pixels={pixels} onDraw={handleDraw} />
      <Chat messages={messages} onSend={sendChat} username={username} />
    </div>
  );
}

export default App;
