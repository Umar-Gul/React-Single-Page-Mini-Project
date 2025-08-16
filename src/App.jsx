import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
     <Navbar brand = "🌐 MyWebsite" />
     <Main
     title = "Welcome to My Website"
     description= "This this the main content area"
     bgImage="https://picsum.photos/1600/900"
      />
      <Footer copyright="© 2025 MyWebsite. All rights reserved."
      />

    </>
  )
}

export default App
