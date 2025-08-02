import { Button } from "@/components/ui/button";
import { Instagram, Facebook, Download, Play, ArrowRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/m.ayan.alam.ayubi.07/",
      icon: Instagram,
      color: "hover:text-pink-500 hover:shadow-pink-500/20",
      bgColor: "bg-gradient-to-r from-purple-500 to-pink-500"
    },
    {
      name: "Facebook", 
      url: "https://www.facebook.com/profile.php?id=100091534430444",
      icon: Facebook,
      color: "hover:text-blue-500 hover:shadow-blue-500/20",
      bgColor: "bg-blue-600"
    },
    {
      name: "Snapchat",
      url: "https://www.snapchat.com/web/07a2567a-d6ec-581a-87eb-7b2f8e368a20",
      icon: () => (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.160 1.219-5.160s-.219-.437-.219-.995c0-.995.578-1.736 1.297-1.736.61 0 .905.458.905 1.006 0 .610-.395 1.544-.593 2.399-.175.741.372 1.344 1.108 1.344 1.297 0 2.296-1.368 2.296-3.344 0-1.751-1.258-2.974-3.055-2.974-2.079 0-3.301 1.556-3.301 3.166 0 .627.24 1.301.541 1.667.059.072.068.135.05.209-.055.23-.177.721-.201.822-.031.13-.102.158-.235.095-1.026-.477-1.667-1.974-1.667-3.176 0-2.594 1.884-4.973 5.432-4.973 2.848 0 5.067 2.03 5.067 4.742 0 2.83-1.786 5.104-4.267 5.104-.833 0-1.618-.434-1.886-1.002l-.515 1.963c-.188.72-.695 1.624-1.039 2.174C9.781 23.916 10.875 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
        </svg>
      ),
      color: "hover:text-yellow-400 hover:shadow-yellow-400/20",
      bgColor: "bg-yellow-400"
    }
  ];

  const skills = ["React", "TypeScript", "Video Editing", "UI/UX Design"];
  const [currentSkill, setCurrentSkill] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-32 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-primary opacity-5 rounded-full blur-3xl"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-60" style={{ animationDelay: "0s", animationDuration: "4s" }}></div>
        <div className="absolute top-3/4 left-3/4 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{ animationDelay: "1s", animationDuration: "6s" }}></div>
        <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-primary/60 rounded-full animate-float opacity-30" style={{ animationDelay: "2s", animationDuration: "5s" }}></div>
      </div>

      {/* Interactive cursor follower */}
      <div 
        className="fixed w-6 h-6 border border-primary/30 rounded-full pointer-events-none z-20 transition-all duration-300 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: isHovered ? 'scale(2)' : 'scale(1)',
          opacity: 0.6
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Enhanced Content */}
          <div className="text-center lg:text-left animate-fade-in-left order-2 lg:order-1">
            {/* Greeting with typing effect */}
            <div className="mb-8">
              <div className="text-lg text-muted-foreground mb-4 animate-fade-in flex items-center justify-center lg:justify-start">
                <span className="mr-2 text-2xl animate-pulse">👋</span>
                <span>Hello, I'm</span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-scale-in">
                Ayan
              </h1>
              <div className="text-xl md:text-2xl lg:text-3xl mb-6 animate-fade-in space-y-2" style={{ animationDelay: "0.2s" }}>
                <div className="text-primary font-semibold">Frontend Developer</div>
                <div className="text-accent font-semibold">Video Editor</div>
              </div>
              
              {/* Dynamic skill showcase with enhanced styling */}
              <div className="text-lg md:text-xl text-muted-foreground animate-fade-in bg-card/30 rounded-full px-6 py-3 border border-border/50 backdrop-blur-sm inline-block" style={{ animationDelay: "0.3s" }}>
                Specializing in{" "}
                <span className="text-primary font-semibold transition-all duration-500 bg-primary/10 px-2 py-1 rounded">
                  {skills[currentSkill]}
                </span>
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl animate-fade-in leading-relaxed mb-8" style={{ animationDelay: "0.4s" }}>
              Passionate about creating <span className="text-primary font-semibold">beautiful</span>, 
              <span className="text-accent font-semibold"> responsive</span> web applications and 
              <span className="text-primary font-semibold"> engaging</span> video content. 
              I bring ideas to life through clean code and compelling visual storytelling.
            </p>

            {/* Enhanced Stats */}
            <div className="grid grid-cols-3 gap-4 py-8 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <div className="text-center p-6 bg-card/50 rounded-xl border border-border/50 hover:bg-card/80 transition-all duration-300 group hover:scale-105">
                <div className="text-3xl md:text-4xl font-bold text-primary group-hover:scale-110 transition-transform duration-300 mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-6 bg-card/50 rounded-xl border border-border/50 hover:bg-card/80 transition-all duration-300 group hover:scale-105">
                <div className="text-3xl md:text-4xl font-bold text-accent group-hover:scale-110 transition-transform duration-300 mb-2">3+</div>
                <div className="text-sm text-muted-foreground">Years Exp</div>
              </div>
              <div className="text-center p-6 bg-card/50 rounded-xl border border-border/50 hover:bg-card/80 transition-all duration-300 group hover:scale-105">
                <div className="text-3xl md:text-4xl font-bold text-primary group-hover:scale-110 transition-transform duration-300 mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 mb-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <Button
                variant="hero"
                size="lg"
                asChild
                className="group animate-float text-lg px-8 py-4"
              >
                <a href="#projects" className="flex items-center">
                  View My Work
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group text-lg px-8 py-4"
              >
                <a href="#contact" className="flex items-center">
                  <Download className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  Download CV
                </a>
              </Button>
            </div>

            {/* Enhanced Social Media Links */}
            <div className="flex justify-center lg:justify-start space-x-6 animate-fade-in" style={{ animationDelay: "0.8s" }}>
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <div key={social.name} className="relative group">
                    <Button
                      variant="social"
                      size="social"
                      asChild
                      className={`${social.color} shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 w-14 h-14`}
                      style={{ animationDelay: `${index * 0.1}s` }}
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
                    {/* Tooltip */}
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-background border border-border px-3 py-2 rounded-lg text-xs text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
                      {social.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right side - Enhanced Photo (moved down) */}
          <div className="flex justify-center lg:justify-end animate-fade-in-right order-1 lg:order-2 mt-16 lg:mt-24">
            <div 
              className="relative group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Enhanced animated background elements */}
              <div className="absolute -inset-8">
                <div className="w-full h-full bg-gradient-primary rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-700 animate-pulse-glow"></div>
              </div>
              
              {/* Multiple floating elements around image */}
              <div className="absolute -top-8 -left-8 w-16 h-16 bg-primary/20 rounded-2xl rotate-12 group-hover:rotate-45 transition-transform duration-500 flex items-center justify-center backdrop-blur-sm border border-primary/20">
                <Sparkles className="w-8 h-8 text-primary animate-pulse" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-accent/20 rounded-2xl -rotate-12 group-hover:-rotate-45 transition-transform duration-500 flex items-center justify-center backdrop-blur-sm border border-accent/20">
                <Play className="w-8 h-8 text-accent animate-pulse" />
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full group-hover:scale-125 transition-transform duration-300 animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full group-hover:scale-125 transition-transform duration-300 animate-float" style={{ animationDelay: "1s" }}></div>

              {/* Main image container */}
              <div className="relative">
                <img
                  src="\lovable-uploads\Screenshot 2025-08-02 164246.png"
                  alt="Ayan - Frontend Developer & Video Editor"
                  className="w-80 h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] object-cover rounded-3xl border-4 border-card shadow-2xl hover:scale-105 transition-all duration-500 group-hover:shadow-glow-primary"
                  style={{
                    filter: 'contrast(1.1) brightness(1.05)',
                  }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                
                {/* Interactive badges */}
                <div className="absolute top-6 right-6 bg-background/90 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <span className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    Available for work
                  </span>
                </div>
                
                <div className="absolute bottom-6 left-6 bg-background/90 backdrop-blur-sm text-accent px-4 py-2 rounded-full text-sm font-medium border border-accent/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  Frontend & Video
                </div>
              </div>

              {/* Enhanced status indicators */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
                <div className="w-4 h-4 bg-primary rounded-full animate-pulse shadow-lg" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-4 h-4 bg-accent rounded-full animate-pulse shadow-lg" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2 group cursor-pointer" onClick={() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}>
          <div className="text-xs text-muted-foreground group-hover:text-primary transition-colors duration-300">Scroll down</div>
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center group-hover:border-accent transition-colors duration-300">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse group-hover:bg-accent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;