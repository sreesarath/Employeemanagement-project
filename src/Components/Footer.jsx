import React from 'react'



function Footer() {
  return (
    <>
      <footer
      style={{
        background: 'linear-gradient(to right, #2a272aff, #312e2eff)',
        color: 'white',
        textAlign: 'center',
        padding: '20px',
        marginTop: '40px',
        borderTop: '2px solid rgba(255,255,255,0.1)',
      }}
    >
        <p style={{ color: '#ddd', lineHeight: '1.6' }}>
            A modern web application to manage employee records efficiently — built with React,
            Axios, and JSON Server. Add, view, edit, and manage your workforce in a few clicks.
          </p>
      <p style={{ margin: 0 }}>
        © {new Date().getFullYear()} Employee Management System | Designed by Sarath
      </p>
      <div style={{ marginTop: '8px' }}>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FF8C00', margin: '0 10px' }}>GitHub</a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#40E0D0', margin: '0 10px' }}>LinkedIn</a>
        <a href="mailto:yourmail@gmail.com" style={{ color: '#FF0080', margin: '0 10px' }}>Contact</a>
      </div>
    </footer>
    </>
  )
}

export default Footer
