import site from "../../data/site.json";

export default function SocialLinks() {
  return (
    <div className="social-links">
      {site.socials.map((item) => (
        <a key={item.label} href={item.url} target="_blank" rel="noreferrer">
          {item.label}<span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
