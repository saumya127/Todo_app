import React from 'react'

export const Footer = () => {
  let footerStyle = {
    position: "relative",
    top: "40vh",
    width: "100%",
    border: "2px solid white"
  }
  return (
    <footer className="bg-dark text-light  py-3" style={footerStyle}>
      <p className="text-center">
        copyright &copy; MyTodosList.com 2025 | All Rights Reserved | Terms and Conditions 
      </p>
    </footer>
  )
}
