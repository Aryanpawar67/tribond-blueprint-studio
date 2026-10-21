import horizontalLogo from "@/assets/tribond-horizontal.png.asset.json";

export function Logo({ className = "h-12 w-40" }: { className?: string }) {
  return (
    <img src={horizontalLogo.url} alt="Tribond Innovations LLP" className={`${className} object-contain object-left`} />
  );
}
