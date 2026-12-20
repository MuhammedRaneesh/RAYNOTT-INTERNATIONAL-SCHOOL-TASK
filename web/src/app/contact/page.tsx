import type { Metadata } from "next";
import { ContactCards } from "@/components/sections/contact/ContactCards";
import { ContactFormSection } from "@/components/sections/contact/ContactFormSection";
import { CampusMapAndDirections } from "@/components/sections/contact/CampusMapAndDirections";
import { CampusVisitSection } from "@/components/sections/contact/CampusVisitSection";

export const metadata: Metadata = {
  title: "Contact Us | Raynott International School",
  description:
    "Contact Raynott International School for admissions, office enquiries, accounts and fees, directions, and campus tour bookings.",
};

export default function ContactPage() {
  return (
    <>
      <ContactCards />
      <ContactFormSection />
      <CampusMapAndDirections />
      <CampusVisitSection />
    </>
  );
}
