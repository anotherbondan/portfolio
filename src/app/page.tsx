import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import LandingModule from "@/modules/LandingModule";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl },
};

export default function Home() {
  return <LandingModule />;
}
