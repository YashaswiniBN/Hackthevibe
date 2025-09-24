import Header from "@/components/Header";
import WelcomeSection from "@/components/WelcomeSection";
import ApiDemo from "@/components/ApiDemo";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <WelcomeSection />
        <div className="border-t bg-muted/30">
          <ApiDemo />
        </div>
      </main>
    </div>
  );
}