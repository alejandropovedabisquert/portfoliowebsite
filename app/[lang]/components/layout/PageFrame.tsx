import { getDictionary } from "@/getDictionaries";
import HeaderNav from "../header/HeaderNav";
import DivisorCustom from "../common/divisor/DivisorCustom";
import FooterNav from "../footer/FooterNav";

/**
 * Marco común de las páginas: header sticky, main y footer separados por DivisorCustom.
 * `anchorBase` se antepone a las anclas de navegación (`#id`) para que funcionen
 * desde páginas que no son la home (p. ej. "/" o "/en/").
 */
export default function PageFrame({
  dict,
  anchorBase = "",
  children,
}: {
  dict: Awaited<ReturnType<typeof getDictionary>>;
  anchorBase?: string;
  children: React.ReactNode;
}) {
  const navDict = anchorBase
    ? {
        ...dict,
        navigation: dict.navigation.map((item) => ({
          ...item,
          href: item.href.startsWith("#") ? `${anchorBase}${item.href}` : item.href,
        })),
      }
    : dict;

  return (
    <>
      <header className="max-w-main mx-2 sticky top-0 border-l-3 border-r-3 border-l-primary border-r-primary bg-background p-4 main:p-8 main:mx-auto z-21">
        <HeaderNav dict={navDict} />
      </header>
      <DivisorCustom className="sticky top-16 md:top-15 main:top-23 z-20" />
      <main className="max-w-main mx-2 border-l-3 border-r-3 border-l-primary border-r-primary p-4 main:p-8 main:mx-auto overflow-x-hidden">
        {children}
      </main>
      <DivisorCustom />
      <footer className="max-w-main mx-2 border-l-3 border-r-3 border-l-primary border-r-primary p-4 main:p-8 main:mx-auto">
        <FooterNav dict={dict.footer} />
      </footer>
    </>
  );
}
