import { Calendar, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Events = () => {
  const events = [
    {
      title: "Arduino Bootcamp",
      date: "Coming Soon",
      time: "TBA",
      location: "Robotics Lab, SIET",
      description: "Introduction to microcontrollers and circuit design for beginners.",
    },
    {
      title: "ROS Workshop",
      date: "Coming Soon",
      time: "TBA",
      location: "Computer Lab, SIET",
      description: "Learn Robot Operating System fundamentals and simulation.",
    },
    {
      title: "Project Showcase",
      date: "Coming Soon",
      time: "TBA",
      location: "Main Auditorium, SIET",
      description: "Annual exhibition featuring member projects and industry demos.",
    },
  ];

  return (
    <section id="events" className="py-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Upcoming Events & Workshops
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay updated with our latest workshops, competitions, and technical
            talks
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6 pb-6">
                <h3 className="text-lg font-semibold mb-4">{event.title}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {event.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
