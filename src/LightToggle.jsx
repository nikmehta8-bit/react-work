import React, { useState } from 'react';

function LightToggle() {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => {
    setIsOn(!isOn);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>The light is { isOn ? 'on' : 'off' }</h1>
      <button 
        onClick={toggleLight}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
         backgroundColor : isOn ? 'yellow' : 'gray' ,
         color :  isOn ? 'black' : 'white' ,
        }}
      >
        Toggle Light
      </button>
    </div>
  );
}

export default LightToggle; // ✅ This is necessary

