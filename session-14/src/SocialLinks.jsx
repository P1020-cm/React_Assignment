function SocialLinks({
  links,
  theme = "light",
}) {
  return (
    <div
      className={`social-links ${theme}`}
    >
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noreferrer"
        >
          {link.icon} {link.name}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;