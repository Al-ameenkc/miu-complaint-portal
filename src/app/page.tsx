import { redirect } from "next/navigation";

export default function RootPage() {
  // This instantly redirects any visitor from "/" to "/login"
  redirect("/login");
}