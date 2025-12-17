import React, { useState } from 'react';

function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="container">
      <h2>Toggle Button</h2>
            <button style={{  backgroundColor: isOn ? "yellow" : "lightgray" }} onClick={() => setIsOn(!isOn)}>
        { isOn ? "on" : "off"}
        </button>
      {isOn && (
        <p>Hello World</p>
      )}
    </div>
  );
}

export default App;
