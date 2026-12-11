/**@format */

import { Separator } from "@/components/ui/separator";

import { ShoppingCart } from "lucide-react";

import { ShoppingCartTabs } from "./tabs";

const shoppingCard = {
  title: "سبد خرید",
};

export function ShoppingCartPag() {
  return (
    <section className="flex flex-col gap-y-12 py-8 mt-[13%]">
      <div className="flex flex-col gap-y-7">
        <div className="flex gap-x-3">
          <ShoppingCart className="text-gray-600" />
          <h2 className="text-base text-gray-900">{shoppingCard.title}</h2>
        </div>
        <Separator />
      </div>
      <ShoppingCartTabs />
    </section>
  );
}
