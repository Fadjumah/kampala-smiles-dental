import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "../components/site-pages";
export const Route = createFileRoute("/clinic")({ head: () => ({ meta: [{ title: "Our Clinic | Turkish Esthetic Dental Clinic" }, { name: "description", content: "Learn about Turkish Esthetic Dental Clinic in Kansanga, Kampala." }] }), component: () => <SitePage page="clinic" /> });
