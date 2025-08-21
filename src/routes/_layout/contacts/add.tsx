import { ContactForm } from "@/components/contact/ContactForm";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/contacts/add")({
  component: RouteComponent,
});

function RouteComponent() {
  return <ContactForm />;
}
