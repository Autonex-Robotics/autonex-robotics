import { Mail, Instagram, Linkedin, Github } from "lucide-react";
import logo from "@/assets/autonex-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border py-12 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="AUTONEX Logo" className="h-8 w-auto" />
              <span className="text-lg font-bold">AUTONEX</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              State Institute of Engineering and Technology Panchkula's official robotics and automation club. Building the next
              generation of engineers and innovators.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("projects");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("events");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Events
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("join");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                >
                  Join Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <a
                  href="mailto:your.email@example.com"
                  className="hover:text-primary transition-colors"
                >
                  your.email@example.com
                </a>
              </li>
              <li>
                <span className="block">Your Venue Here</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} AUTONEX - SIET Robotics & Automation Club. All rights reserved.</p>
          <p className="mt-2 text-xs">
            Content is editable via config.json for non-technical updates
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
