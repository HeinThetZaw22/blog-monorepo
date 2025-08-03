import { deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";

export async function GET() {
  await deleteSession();
  //if u store session in db backend, delete it from there as well

  redirect("/");
}
