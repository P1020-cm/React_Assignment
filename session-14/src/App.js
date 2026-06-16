import "./App.css";

import ProfileCard from "./ProfileCard";
import SocialLinks from "./SocialLinks";
import ProjectCard from "./ProjectCard";

function App() {
  const socialLinks = [
    {
      name: "Instagram",
      icon: "📸",
      url: "https://instagram.com",
    },
    {
      name: "LinkedIn",
      icon: "💼",
      url: "https://linkedin.com",
    },
    {
      name: "GitHub",
      icon: "💻",
      url: "https://github.com",
    },
  ];

  return (
    <div className="container">
      <h1>🚀 InstaBio Portfolio</h1>

      <ProfileCard
        name="Paras Sorthiya"
        profilePic="Image"
        bio="React Developer | Learning Full Stack Development"
      />

      <SocialLinks
        links={socialLinks}
        theme="dark"
      />

      <h2 className="section-title">
        My Projects
      </h2>

      <ProjectCard
        projectTitle="Spotify Clone"
        description="Music streaming UI built with React."
        imageUrl="https://picsum.photos/400/200"
        githubLink="https://github.com"
        liveDemoLink="https://netlify.com"
      />
    </div>
  );
}

export default App;