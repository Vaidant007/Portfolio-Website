import React from "react";
import "./skills.css";

const groups = [
  { title: "Languages", items: ["C++", "C", "Python", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks & Libraries", items: ["React", "Next.js", "Flask", "Tailwind CSS", "Bootstrap", "Zod"] },
  { title: "Backend & APIs", items: ["REST APIs", "Firebase", "Firestore", "Google APIs", "Gemini API"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Vercel", "Netlify", "VS Code"] },
  { title: "Core CS", items: ["DSA", "OOP", "Hashing"] },
  { title: "AI / LLM", items: ["MCP", "LLM Post-Training", "Prompt Engineering", "Red Teaming", "RLHF-style Evaluation", "Data Annotation"] },
];

function Skills() {
  return (
    <section className="skills section">
      <h2 className="section__title1">Skills</h2>
      <span className="section__subtitle1">Technical Proficiencies</span>

      <div className="skills__grid">
        {groups.map(({ title, items }) => (
          <div className="skills__card" key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;