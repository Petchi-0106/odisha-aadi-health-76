import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ChatDemo from "@/components/ChatDemo";
import DiseaseInfo from "@/components/DiseaseInfo";
import VaccinationSchedule from "@/components/VaccinationSchedule";
import EmergencyServices from "@/components/EmergencyServices";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <ChatDemo />
      <DiseaseInfo />
      <VaccinationSchedule />
      <EmergencyServices />
      <Footer />
    </div>
  );
};

export default Index;
