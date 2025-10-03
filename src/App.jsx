// App.js - Main entry point
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Plans from './components/Plans';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Chatbot /> {/* AI Chatbot overlay */}
        <main>
  <Routes>
    <Route
      path="/"
      element={
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Plans />
        </>
      }
    />
    <Route path="/skills" element={<Skills />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/plans" element={<Plans />} />
  </Routes>
</main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;