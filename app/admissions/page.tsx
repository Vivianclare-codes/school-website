
import AdmissionsHero from "@/components/sections/AdmissionsHero";
import AdmissionRequirements from "@/components/sections/AdmissionRequirements";
import AdmissionProcess from "@/components/sections/AdmissionProcess";
import AdmissionDocuments from "@/components/sections/AdmissionDocuments";
import AdmissionsFAQ from "@/components/sections/AdmissionsFAQ";
import AdmissionsEnquiry from "@/components/sections/AdmissionsEnquiry";

export default function AdmissionsPage() {
  return (
    <main>
      <AdmissionsHero />
      <AdmissionRequirements />
      <AdmissionProcess />
      <AdmissionDocuments />
      <AdmissionsFAQ />
      <AdmissionsEnquiry />
    </main>
  );
}