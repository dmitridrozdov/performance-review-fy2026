import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeedbacksSection from "@/components/FeedbacksSection";
import DeliverablesSection from "@/components/DeliverablesSection";
import DevelopmentSection from "@/components/DevelopmentSection";
import GoalsSection from "@/components/GoalsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <FeedbacksSection />
      <DeliverablesSection />
      <DevelopmentSection />
      <GoalsSection />
      <Footer />
    </main>
  );
}
