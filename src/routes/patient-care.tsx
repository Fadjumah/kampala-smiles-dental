import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "../components/site-pages";
export const Route = createFileRoute("/patient-care")({ head: () => ({ meta: [{ title: "Patient Care | Turkish Esthetic Dental Clinic" }, { name: "description", content: "Prepare for a dental visit and understand what to expect at Turkish Esthetic Dental Clinic." }] }), component: () => <SitePage page="patient-care" /> });
