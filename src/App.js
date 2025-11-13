import React from "react";
import Navigation from "./Navigation";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import PersonalInfo from "./PersonalInfo";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navigation />
      <section id="home">
        <Home />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="contact">
        <PersonalInfo />
      </section>
    </div>
  );
}

export default App;
