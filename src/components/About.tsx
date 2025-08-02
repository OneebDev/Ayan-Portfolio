import { Button } from "@/components/ui/button";
import { Code, Video, Palette, Zap } from "lucide-react";

const About = () => {
  const skills = [
    {
      category: "Frontend Development",
      icon: Code,
      items: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS", "Next.js"]
    },
    {
      category: "Video Editing",
      icon: Video,
      items: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "Motion Graphics"]
    },
    {
      category: "Design Tools",
      icon: Palette,
      items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva", "Sketch"]
    },
    {
      category: "Other Skills",
      icon: Zap,
      items: ["Git", "Node.js", "MongoDB", "API Integration", "Responsive Design", "SEO"]
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate Frontend Developer and Video Editor with a keen eye for design and attention to detail. 
            I love creating digital experiences that are both functional and visually appealing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in-left">
            <h3 className="text-2xl font-bold mb-6 text-foreground">My Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Started my journey in web development with a fascination for creating interactive and 
                responsive user interfaces. Over the years, I've honed my skills in modern frontend 
                technologies and frameworks.
              </p>
              <p>
                Parallel to my development career, I discovered my passion for video editing and 
                content creation. This combination of technical and creative skills allows me to 
                approach projects from both analytical and artistic perspectives.
              </p>
              <p>
                When I'm not coding or editing videos, you can find me exploring new technologies, 
                contributing to open-source projects, or creating content for social media platforms.
              </p>
            </div>
            <div className="mt-8">
              <Button variant="hero" size="lg" asChild>
                <a href="#contact">Let's Connect</a>
              </Button>
            </div>
          </div>

          <div className="animate-fade-in-right">
            <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Quick Facts</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Experience:</span>
                  <span className="text-primary font-medium">3+ Years</span>
                </div>
                <div className="flex justify-between">
                  <span>Projects Completed:</span>
                  <span className="text-primary font-medium">50+</span>
                </div>
                <div className="flex justify-between">
                  <span>Videos Edited:</span>
                  <span className="text-primary font-medium">200+</span>
                </div>
                <div className="flex justify-between">
                  <span>Happy Clients:</span>
                  <span className="text-primary font-medium">30+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, index) => {
            const IconComponent = skillGroup.icon;
            return (
              <div
                key={skillGroup.category}
                className="bg-card rounded-lg p-6 shadow-lg border border-border hover:shadow-glow-primary transition-all duration-300 hover:scale-105 animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg mr-3 group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{skillGroup.category}</h3>
                </div>
                <div className="space-y-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-2 py-1 text-xs bg-muted text-muted-foreground rounded mr-2 mb-1 hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;