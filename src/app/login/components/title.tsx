/**@format */

import Image from "next/image";

import { mockLoginTitle } from "../data/mock-login";

export function Title() {
  return (
    <div className=" flex flex-col items-center gap-y-2 md:gap-y-3">
      <div className="flex items-center gap-x-1">
        <h2 className="text-3xl text-gray-800">{loginTitle.title}</h2>
        <Image alt="logo" src={loginTitle.image} className="w-25" />
      </div>
      <p className="text-xs xs:text-sm md:text-base text-gray-600">{mockLoginTitle.text}</p>
    </div>
  );
}
