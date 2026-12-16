import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "../components/site-pages";
export const Route = createFileRoute("/contact")({ head: () => ({ meta: [{ title: "Contact | Turkish Esthetic Dental Clinic" }, { name: "description", content: "Contact Turkish Esthetic Dental Clinic in Kansanga, Ggaba Road, Kampala." }] }), component: () => <SitePage page="contact" /> });
