import React from "react";

function Navigation() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navigation">
      <ul>
        <li>
          <button onClick={() => scrollToSection("home")}>Home</button>
        </li>
        <li>
          <button onClick={() => scrollToSection("about")}>About Me</button>
        </li>
        <li>
          <button onClick={() => scrollToSection("skills")}>Skills</button>
        </li>
        <li>
          <button onClick={() => scrollToSection("contact")}>
            Contact Information
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
