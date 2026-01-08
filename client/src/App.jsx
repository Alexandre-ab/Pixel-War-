import useWebSocket from './hooks/useWebSocket';
import Canvas from './hooks/Components/Canvas';
import Chat from './hooks/Components/chat';
import ColorPalette from './hooks/Components/ColorPalette';
import { useState } from 'react';

function App() {
  const { pixels, messages, isConnected, sendDraw, sendChat } = useWebSocket('ws://localhost:8080');
  const [selectedColor, setSelectedColor] = useState('#000000');
  const handleDraw = (x, y) => {
    sendDraw(x, y, selectedColor);
  };
  return (
    <div>
      {isConnected ? 'connected' : 'not connected'}
      <ColorPalette
        onColorSelect={setSelectedColor}
        selectedColor={selectedColor}
      />
    <Canvas 
    pixels={pixels}
    onDraw = {handleDraw}
    />
<Chat
    messages={messages}
    onSend={sendChat}
    />
  </div>
);
}

export default App;