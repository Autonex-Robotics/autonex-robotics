import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Projects from "@/components/Projects";
import Events from "@/components/Events";
import JoinCTA from "@/components/JoinCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Projects />
        <Events />
        <JoinCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
