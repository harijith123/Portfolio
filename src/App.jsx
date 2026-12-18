import React from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'
import NavbarCom from './components/NavbarCom'
import Project from './components/Project'
import Skills from './components/Skills'

function App() {
  return (
    <>
    <NavbarCom/>
    <Home/>
    <About/>
    <Project/>
    <Skills/>
    <Contact/>
    </>
  )
}

export default App