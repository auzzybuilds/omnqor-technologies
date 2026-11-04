import { redirect } from "next/navigation";

/** Legacy route — solutions live on the homepage. */
export default function EcosystemRedirectPage() {
  redirect("/#solutions");
}
