import React from 'react'
import "./App.css";
import Header from './components/header/Header';
import Home from './components/home/Home';
import About from './components/about/About';
import Skills from "./components/skills/Skills";
import Project from './components/projects/Project';
import Contact from './components/contact/Contact';

const App = () => {
  return (
    <>
      <Header/>
      <main className="main">
        <div id="home"><Home/></div>
        <div id="about"><About/></div>
        <div id="project"><Project/></div>
        <div id="skills"><Skills/></div>
        <div id="contact"><Contact/></div>
      </main>
    </>
  )
}

export default App