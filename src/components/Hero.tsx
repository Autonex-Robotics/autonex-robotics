import { GradientButton } from "@/components/ui/gradient-button";
import { ChevronRight } from "lucide-react";
import AnimatedShaderBackground from "@/components/ui/animated-shader-background";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center pt-16 overflow-hidden">
      {/* Animated Shader Background */}
      <AnimatedShaderBackground />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-background/40 z-[1]" />

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build the Future with
            <span className="block text-primary mt-2">Robotics & AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Join State Institute of Engineering and Technology Panchkula's official robotics club. Learn, innovate, and create
            cutting-edge automation projects with hands-on experience and
            industry mentorship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <GradientButton
              onClick={() => scrollToSection("join")}
              className="text-lg h-14 px-8"
            >
              Get Involved
              <ChevronRight className="ml-2" size={20} />
            </GradientButton>
            <GradientButton
              onClick={() => scrollToSection("projects")}
              variant="secondary"
              className="text-lg h-14 px-8"
            >
              See Projects
            </GradientButton>
          </div>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse pointer-events-none z-[1]" />
    </section>
  );
};

export default Hero;
