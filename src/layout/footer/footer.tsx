/**@format */

import { FooterCopyRight } from "./copyRight";
import { FooterMain } from "./main/main";

export function Footer() {
  return (
    <footer dir="rtl" className="pt-[6%] mb-13 lg:mb-0 bg-nutral-50">
      <FooterMain />
      <FooterCopyRight />
    </footer>
  );
}
