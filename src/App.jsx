import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import heroImage from './assets/hero-img.png';
import Search from './Components/Search.jsx';

function App() {
  return (
    <main>
      <div  className="pattern"/>
    <div className="wrapper">
      <header>
       <img src={heroImage} alt="Hero Image" />
        <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>
      </header>
      <Search />
    </div>
  </main>
  )
}

export default App
