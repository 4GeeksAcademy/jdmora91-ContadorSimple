import React from 'react';


const digitalStyle = {
  fontFamily: "'Courier New', monospace",
  fontSize: "10rem",
  color: "#eff0ed25",
  backgroundColor: "#060533ea",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 0 20px rgba(167, 66, 36, 1)",
  display: "inline-block",
  textShadow: "0 0 5px #041546e8, 0 0 10px #fafafaff" 
};

function Home({ segundos }) {

  const formatoLED = (num) => {
    return String(num).padStart(6, '0');
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div style={digitalStyle}>
        {formatoLED(segundos)}
      </div>
    </div>
  );
}

export default Home;