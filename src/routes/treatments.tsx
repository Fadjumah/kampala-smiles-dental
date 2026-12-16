import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "../components/site-pages";
export const Route = createFileRoute("/treatments")({ head: () => ({ meta: [{ title: "Dental Treatments | Turkish Esthetic Dental Clinic" }, { name: "description", content: "Explore dental services at Turkish Esthetic Dental Clinic in Kansanga, Kampala." }] }), component: () => <SitePage page="treatments" /> });
