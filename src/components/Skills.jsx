import React from 'react';
import PageNav from './PageNav';

const SKILLS_SECTIONS = [
  {
    "id": "programming-languages",
    "title": "Programming Languages",
    "description": "Core languages used for systems programming, data pipelines, and application logic.",
    "skills": [
      {
        "name": "Python",
        "level": "ADVANCED",
        "type": "advanced"
      },
      {
        "name": "Java",
        "level": "ADVANCED",
        "type": "advanced"
      },
      {
        "name": "C",
        "level": "ADVANCED",
        "type": "advanced"
      },
      {
        "name": "C++",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "JavaScript (ES6+)",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "TypeScript",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "SQL",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      }
    ]
  },
  {
    "id": "ai-ml-vision",
    "title": "AI, ML & Computer Vision",
    "description": "Model engineering, neural networks, computer vision, and generative agent pipelines",
    "skills": [
      {
        "name": "PyTorch & TensorFlow",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "OpenCV",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Google Gemini API",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "LangChain",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Scikit-Learn",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Pandas & NumPy",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      }
    ]
  },
  {
    "id": "web-fullstack",
    "title": "Web & Full-Stack Engineering",
    "description": "Crafting modern, accessible, responsive and high-performance interfaces and APIs.",
    "skills": [
      {
        "name": "React.js",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Next.js (App Router)",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "FastAPI",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Node.js & Express",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "RESTful API Design",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Modern CSS & Neo-Brutalism",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      }
    ]
  },
  {
    "id": "databases-devops",
    "title": "Databases, Cloud & DevOps",
    "description": "Data persistence, relational & NoSQL schema design, and CI/CD pipelines.",
    "skills": [
      {
        "name": "PostgreSQL & Supabase",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "MySQL",
        "level": "ADVANCED",
        "type": "advanced"
      },
      {
        "name": "MongoDB",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      },
      {
        "name": "Git & GitHub Actions",
        "level": "INTERMEDIATE",
        "type": "intermediate"
      }
    ]
  }
];

function getSkillPillClass(skill) {
  const level = (skill.level || '').toUpperCase().trim();
  if (level.includes('ADVANC')) {
    return 'pill-advanced'; // First image: Solid Electric Cyan background + dark text
  }
  if (level.includes('INTERMEDIATE')) {
    return 'pill-intermediate'; // Second image: Cyan border + white name + cyan level
  }
  return 'pill-standard'; // Others: Normal clean design without cyan highlight
}

export default function Skills() {
  return (
    <div className="page-wrapper skills-page-view">
      <section id="skills" className="section-padding skills-section">
        <div className="container skills-grid-container">
          {/* Section Header */}
          <div className="section-header">
            <h1 className="section-title">
              Skills & <span className="text-copper">Expertise</span>
            </h1>
          </div>

          {/* 2x2 Separate Boxes Grid (Exact Match to User Screenshot) */}
          <div className="skills-separate-grid">
            {SKILLS_SECTIONS.map((sec) => (
              <div key={sec.id} className="portfolio-card skills-box-card">
                <div className="skills-box-header">
                  <h2 className="skills-box-title">{sec.title}</h2>
                  <p className="skills-box-desc">{sec.description}</p>
                  <div className="skills-box-divider" />
                </div>

                <div className="skills-box-pills">
                  {sec.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`skill-pill ${getSkillPillClass(skill)}`}
                    >
                      <span className="skill-pill-name">{skill.name}</span>
                      <span className="skill-pill-dot">•</span>
                      <span className="skill-pill-level font-mono">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page Navigation */}
      <PageNav
        prev={{ label: 'About Me', path: '/about' }}
        next={{ label: 'Certificates', path: '/certificates' }}
      />
    </div>
  );
}
