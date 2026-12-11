/**@format */

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

import { mockBestSelling } from "../../data/mock-home";

import { ChevronLeft } from "lucide-react";

import Link from "next/link";

export function ProductsTitle() {
  return (
    <div className="flex items-center justify-between gap-x-1 sm:gap-x-3 lg:gap-x-5">
      <h2 className="text-sm sm:text-base text-primary">{mockBestSelling.title}</h2>
      <Separator className="hidden xs:flex flex-1" />
      <Link href={"/products"}>
        <Button variant={"link"} className="shrink-0 px-0">
          <div className="flex items-center gap-x-1">
            <p className="text-xs sm:text-sm">مشاهده همه</p>
            <ChevronLeft className="size-3 sm:size-5" />
          </div>
        </Button>
      </Link>
    </div>
  );
}
