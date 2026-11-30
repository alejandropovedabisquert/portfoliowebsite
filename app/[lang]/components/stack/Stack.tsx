import { getDictionary } from "@/getDictionaries";
import TitleCustom from "../common/title/TitleCustom";
import Image from "next/image";
import StackCard from "./StackCard";

export default function Stack({
  dict,
}: {
  dict: Awaited<ReturnType<typeof getDictionary>>["portfolio"]["stack"];
}) {
  return (
    <div id="stack" className="relative py-8">
      <div className="relative w-fit">
        <TitleCustom
          as="h2"
          className="text-right text-2xl sm:text-4xl main:text-5xl"
          text={dict.title}
        />
        <Image
          src="/stack/arrow.svg"
          alt=""
          aria-hidden="true"
          width={300}
          height={20}
          className="absolute w-24 sm:w-32 top-4 main:top-6 main:w-30 -right-30 sm:-right-36 main:-right-40"
        />
      </div>
      <div>
        <div className="mt-18 sm:mt-24">
          {dict.categories.map((category, idx) => (
            <div key={idx} className="flex flex-col mt-4">
              <h3 className="text-2xl font-bold mb-4">{category.name}</h3>
              <ul className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 grid-wrap gap-4">
                {category.technologies.map((tech, idx) => (
                  <StackCard key={idx} tech={tech.name} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
