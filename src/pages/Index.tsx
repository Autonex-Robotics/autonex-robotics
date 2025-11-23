import React, { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

const Hero = React.lazy(() => import("@/components/Hero"));
const Features = React.lazy(() => import("@/components/Features"));
const Projects = React.lazy(() => import("@/components/Projects"));
const Events = React.lazy(() => import("@/components/Events"));
const JoinCTA = React.lazy(() => import("@/components/JoinCTA"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Suspense fallback={<Skeleton className="w-full h-96" />}>
          <Hero />
          <Features />
          <Projects />
          <Events />
          <JoinCTA />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
