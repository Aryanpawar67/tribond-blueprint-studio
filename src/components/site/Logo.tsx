import horizontalLogo from "@/assets/rennexa-horizontal.png.asset.json";
import { SITE } from "@/lib/site";

export function Logo({ className = "h-12 w-40" }: { className?: string }) {
  return (
    <img src={horizontalLogo.url} alt={SITE.legalName} className={`${className} object-contain object-left`} />
  );
}
