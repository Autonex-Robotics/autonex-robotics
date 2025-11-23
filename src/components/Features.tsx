import { Wrench, Users, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: "Hands-On Workshops",
      description:
        "Regular technical workshops covering Arduino, ROS, IoT, and advanced robotics. Learn by building real projects from day one.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Project Mentorship",
      description:
        "Work alongside experienced members and faculty on cutting-edge projects. Get guidance from concept to competition-ready prototypes.",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary" />,
      title: "Industry Tie-ups",
      description:
        "Connect with leading robotics companies and startups. Gain exposure to real-world automation challenges and career opportunities.",
    },
  ];

  return (
    <section className="py-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Join AUTONEX?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide the platform, tools, and community to transform your ideas
            into reality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-8 pb-8">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
