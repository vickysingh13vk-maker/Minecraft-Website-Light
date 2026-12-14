import { redirect } from "next/navigation";
import { minecraftShopUrl } from "@/lib/shop";

export default function StoresPage() {
  redirect(minecraftShopUrl);
}
