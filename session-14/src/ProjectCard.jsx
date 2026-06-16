/*
GitHub Copilot Suggested Structure:

ProjectCard Component
- projectTitle
- description
- imageUrl
- githubLink
- liveDemoLink

Display project image,
title, description and buttons
for GitHub & Live Demo.
*/

function ProjectCard({
  projectTitle,
  description,
  imageUrl,
  githubLink,
  liveDemoLink,
}) {
  return (
    <div className="project-card">
      <img
        src={imageUrl}
        alt={projectTitle}
      />

      <h3>{projectTitle}</h3>

      <p>{description}</p>

      <div className="btn-group">
        <a
          href={githubLink}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href={liveDemoLink}
          target="_blank"
          rel="noreferrer"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;