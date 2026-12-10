import type { Metadata } from "next";
import { getSiteData } from "@/lib/store";
import CheckoutClient from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout — order on WhatsApp",
  description:
    "Send your Bloody Phool order on WhatsApp. Nothing is charged online — she confirms the bouquet and the price before you pay.",
};

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  const data = getSiteData();
  return (
    <CheckoutClient
      settings={{ whatsapp: data.settings.whatsapp, checkoutNote: data.settings.checkoutNote }}
    />
  );
}
