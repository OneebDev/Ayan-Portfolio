import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/m.ayan.alam.ayubi.07/",
      icon: Instagram,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100091534430444",
      icon: Facebook,
    },
    {
      name: "Snapchat",
      url: "https://www.snapchat.com/web/07a2567a-d6ec-581a-87eb-7b2f8e368a20",
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.160 1.219-5.160s-.219-.437-.219-.995c0-.995.578-1.736 1.297-1.736.61 0 .905.458.905 1.006 0 .610-.395 1.544-.593 2.399-.175.741.372 1.344 1.108 1.344 1.297 0 2.296-1.368 2.296-3.344 0-1.751-1.258-2.974-3.055-2.974-2.079 0-3.301 1.556-3.301 3.166 0 .627.24 1.301.541 1.667.059.072.068.135.05.209-.055.23-.177.721-.201.822-.031.13-.102.158-.235.095-1.026-.477-1.667-1.974-1.667-3.176 0-2.594 1.884-4.973 5.432-4.973 2.848 0 5.067 2.03 5.067 4.742 0 2.83-1.786 5.104-4.267 5.104-.833 0-1.618-.434-1.886-1.002l-.515 1.963c-.188.72-.695 1.624-1.039 2.174C9.781 23.916 10.875 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
        </svg>
      ),
    }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Ayan
            </h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Frontend Developer & Video Editor passionate about creating beautiful digital experiences 
              and compelling visual content.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <Button
                    key={social.name}
                    variant="social"
                    size="icon"
                    asChild
                    className="hover:shadow-glow-primary"
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                    >
                      <IconComponent />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <div key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold text-foreground mb-4">Services</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>Frontend Development</p>
              <p>Video Editing</p>
              <p>UI/UX Design</p>
              <p>Content Creation</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm mb-4 md:mb-0">
              © {currentYear} Ayan. All rights reserved.
            </p>
            <div className="flex items-center text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500 animate-pulse" />
              <span>using React & Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;