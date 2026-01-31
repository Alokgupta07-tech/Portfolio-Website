import { Github, Linkedin, Instagram } from "lucide-react";

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

const socialLinks = [
  { icon: Github, href: "https://github.com/Alokgupta07-tech", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/alokgupta88094", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/alok_gupta__23", label: "Instagram" },
];

const SocialLinks = ({ className = "", iconSize = 20 }: SocialLinksProps) => {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/60 hover:text-primary transition-colors duration-300 hover:-translate-y-1"
          aria-label={social.label}
        >
          <social.icon size={iconSize} />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
