import { GradientButton } from "@/components/ui/gradient-button";
import { ArrowRight } from "lucide-react";

const JoinCTA = () => {
  return (
    <section id="join" className="py-20 px-4 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Building?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Join a community of innovators, makers, and future engineers. Whether
            you're a beginner or experienced, there's a place for you at AUTONEX.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GradientButton
              className="text-lg h-14 px-8"
              onClick={() => window.open("YOUR_GOOGLE_FORM_LINK_HERE", "_blank")}
            >
              Join
              <ArrowRight className="ml-2" size={20} />
            </GradientButton>
            <GradientButton
              variant="secondary"
              className="text-lg h-14 px-8"
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact Us
            </GradientButton>
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Any Branch student can join. No prior experience needed, Just a laptop and a ambition
          </p>
        </div>
      </div>
    </section>
  );
};

export default JoinCTA;
