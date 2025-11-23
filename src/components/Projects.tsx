import { Card, CardContent } from "@/components/ui/card";
import lineFollower from "@/assets/project-line-follower.png";
import roboticArm from "@/assets/project-robotic-arm.png";
import iotDashboard from "@/assets/project-iot-dashboard.png";

const Projects = () => {
  const projects = [
    {
      image: lineFollower,
      title: "Autonomous Line Follower",
      description:
        "Arduino-based autonomous vehicle with IR sensors and PID control. Competed in national robotics competitions with top-3 finishes.",
    },
    {
      image: roboticArm,
      title: "6-DOF Robotic Arm",
      description:
        "Industrial-grade robotic arm with servo control and inverse kinematics. Pick-and-place automation with precision accuracy.",
    },
    {
      image: iotDashboard,
      title: "IoT Monitoring System",
      description:
        "Real-time sensor dashboard with ESP32 and cloud connectivity. Monitor environmental data and control actuators remotely.",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See what our members have built. From autonomous systems to industrial
            automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="pt-6 pb-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
