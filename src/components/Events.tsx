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

        <div className="text-center">
          <p className="text-lg text-muted-foreground">
            Exciting events and workshops are coming soon. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Events;
