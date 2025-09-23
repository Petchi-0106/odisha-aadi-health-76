import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { QuickActions } from "@/components/QuickActions";
import PersonalizedAIHealthChat from "@/components/PersonalizedAIHealthChat";
import DiseaseInfo from "@/components/DiseaseInfo";
import VaccinationSchedule from "@/components/VaccinationSchedule";
import VaccinationReminders from "@/components/VaccinationReminders";
import AppointmentScheduler from "@/components/AppointmentScheduler";
import MedicalHistory from "@/components/MedicalHistory";
import SMSWhatsAppIntegration from "@/components/SMSWhatsAppIntegration";
import EmergencyServices from "@/components/EmergencyServices";
import HospitalFinder from "@/components/HospitalFinder";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <QuickActions />
      <Features />
      <PersonalizedAIHealthChat />
      <AppointmentScheduler />
      <HospitalFinder />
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
