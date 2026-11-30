import Image from "next/image";
import { StackMap, type StackKey } from "./stack.config";

export default function StackCard({ tech }: { tech: string }) {
  const stackInfo = StackMap[tech as StackKey];

  if (!stackInfo) {
    return (
      <li className="flex flex-col items-center w-1/2">
        <span className="text-center font-semibold text-lg">{tech}</span>
      </li>
    );
  }

  return (
    <li className="flex flex-col items-center gap-2 relative border-4 border-primary p-2 transition-all duration-300 bg-accent/10 hover:border-accent hover:rounded hover:bg-primary/10 hover:scale-105">
      <Image
        src={stackInfo.icon}
        alt={stackInfo.name}
        width={50}
        height={50}
        className="w-10 h-10 object-contain"
      />
      <span className="text-center font-semibold text-base">
        {stackInfo.name}
      </span>
    </li>
  );
}
