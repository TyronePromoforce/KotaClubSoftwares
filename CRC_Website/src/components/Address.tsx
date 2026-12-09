import { addressLines } from "@/lib/site";

export function Address({ className = "" }: { className?: string }) {
  return (
    <address className={`not-italic ${className}`}>
      {addressLines.map((line) => (
        <span key={line} className="block">{line}</span>
      ))}
    </address>
  );
}
