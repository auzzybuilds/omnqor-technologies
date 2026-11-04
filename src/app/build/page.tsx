import { redirect } from "next/navigation";

/** Legacy route — project inquiries now use Contact. */
export default function BuildRedirectPage() {
  redirect("/contact");
}
