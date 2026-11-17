"use client";

/**@format */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useLoginStore } from "../store/useLoginStore";

import { mockRegister } from "../data/mock-login";

import { X } from "lucide-react";

import { registerPhone } from "@/actions/auth";

import { useActionState } from "react";

export function Register() {
  const setPage = useLoginStore((state) => state.setPage);
  const [state, action, pending] = useActionState(registerPhone, undefined);
  return (
    <form
      action={action}
      className="flex flex-col gap-y-8 sm:gap-y-10 2xl:gap-y-12 bg-white w-70 xs:w-90 md:w-100 lg:w-110 rounded-md lg:rounded-lg xl:rounded-xl px-4 
      sm:px-6 lg:px-8 2xl:px-10 py-4 xs:py-6 sm:py-8 xl:py-10"
    >
      <div className="flex flex-col gap-y-3 xs:gap-y- sm:gap-y-4">
        <p className="text-sm sm:text-base text-gray-800">{mockRegister.title}</p>
        <p className="text-[13px] sm:text-sm text-gray-800">{mockRegister.text}</p>
      </div>
      <div className="flex flex-col gap-y-3 sm:gap-y-4 lg:gap-y-6 2xl:gap-y-8">
        <div className="flex flex-col gap-y-2 relative">
          <p className="text-xs lg:text-sm text-gray-900">{mockRegister.label}</p>
          <Input
            id="phone"
            name="phone"
            type="text"
            inputMode="numeric"
            placeholder="۰۹۱۲۶۹۹۶۷۵۵"
            className="h-11 pr-4 text-xs sm:text-sm lg:text-base rounded-md"
          />
          <Button variant={"ghost"} className="absolute top-7.5 lg:top-8.5 left-1">
            <X className="size-3 sm:size-3.5" />
          </Button>
        </div>
        {state?.errors?.phone && <p>{state.errors.phone}</p>}
        <div className="flex flex-col gap-y-3">
          <Button
            disabled={pending}
            type="submit"
            variant={"shoppingCard"}
            size={"xl"}
            onClick={() => setPage("verification-code")}
          >
            <p className="text-xs sm:text-sm">ورود به زی هوم</p>
          </Button>
          <p className="text-[10px] lg:text-xs text-gray-800 text-center">
            با ورود به <span className="text-primary">زی هوم،</span> شما شرایط استفاده و{" "}
            <span className="text-primary">قوانین حریم خصوصی</span> ما را می‌پذیرید.
          </p>
        </div>
      </div>
    </form>
  );
}
