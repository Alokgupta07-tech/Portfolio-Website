import SocialLinks from "./SocialLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display font-bold text-2xl">
              Alok Kumar
            </a>
            <p className="text-background/60 mt-2 text-sm">
              Building digital experiences that matter
            </p>
          </div>

          <SocialLinks className="[&_a]:text-background/60 [&_a:hover]:text-background" />

          <p className="text-background/50 text-sm">
            © {currentYear} Alok Kumar. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
