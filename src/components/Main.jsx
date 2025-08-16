import React from "react";

function Main({ title, description, bgImage }) {
  const mainStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "80vh",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textShadow: "2px 2px 6px rgba(0,0,0,0.6)",
    padding: "20px",
  };

  return (
    <main style={mainStyle}>
      <h1>{title}</h1>
      <p>{description}</p>
    </main>
  );
}

export default Main;
