import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AIHealthChat from "@/components/AIHealthChat";
import DiseaseInfo from "@/components/DiseaseInfo";
import VaccinationSchedule from "@/components/VaccinationSchedule";
import VaccinationReminders from "@/components/VaccinationReminders";
import MedicalHistory from "@/components/MedicalHistory";
import SMSWhatsAppIntegration from "@/components/SMSWhatsAppIntegration";
import EmergencyServices from "@/components/EmergencyServices";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <AIHealthChat />
      <DiseaseInfo />
      <VaccinationSchedule />
      <VaccinationReminders />
      <MedicalHistory />
      <SMSWhatsAppIntegration />
      <EmergencyServices />
      <Footer />
    </div>
  );
};

export default Index;
