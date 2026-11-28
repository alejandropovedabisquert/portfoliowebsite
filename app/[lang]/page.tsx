import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/getDictionaries";
import Presentation from "./components/presentation/Presentation";
import Experience from "./components/experience/Experience";
import Projects from "./components/projects/Projects";
import About from "./components/about/About";
import Stack from "./components/stack/Stack";
import Contact from "./components/contact/Contact";
import PageFrame from "./components/layout/PageFrame";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  return (
    <PageFrame dict={dict}>
      <Presentation dict={dict.portfolio.presentation} />
      <About dict={dict.portfolio.about} />
      <Experience dict={dict.portfolio.experience} />
      <Stack dict={dict.portfolio.stack} />
      <Projects dict={dict.portfolio.projects} />
      <Contact dict={dict.portfolio.contact} />
    </PageFrame>
  );
}
