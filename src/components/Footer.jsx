import React from 'react'

const Footer = ({copyright}) => {
  return (
    <footer style={{padding: "10px", textAlign: "center", background: "#333", color: "white", marginTop:"20px"}}>
   <p>{copyright}</p>
    </footer>
  )
}

export default Footer
