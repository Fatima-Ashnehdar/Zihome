/**@format */

import Image from "next/image";

import { mockLoginTitle } from "../data/mock-login";

export function Title() {
  return (
    <div className=" flex flex-col items-center gap-y-2 md:gap-y-3">
      <div className="flex items-center gap-x-1">
        <p className="text-lg xs:text-xl md:text-2xl 2xl:text-3xl text-gray-800">
          {mockLoginTitle.title}
        </p>
        <Image alt="logo" src={mockLoginTitle.image} className="w-18 xs:w-20 md:w-22 2xl:w-25" />
      </div>
      <p className="text-xs xs:text-sm md:text-base text-gray-600">{mockLoginTitle.text}</p>
    </div>
  );
}
