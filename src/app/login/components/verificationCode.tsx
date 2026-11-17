"use client";

/**@format */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useLoginStore } from "../store/useLoginStore";

import { mockVerificationCode } from "../data/mock-login";

import { ChevronLeft } from "lucide-react";

import { verifyCode } from "@/actions/auth";

import { useActionState, useRef } from "react";

export function VerificationCode() {
  const setPage = useLoginStore((state) => state.setPage);
  const phone = useLoginStore((state) => state.phone);
  const [state, action] = useActionState(verifyCode, undefined);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  return (
    <form
      action={action}
      className="flex flex-col gap-y-6 sm:gap-y-8 lg:gap-y-10 2xl:gap-y-12 bg-white w-70 xs:w-80 md:w-100 xl:w-110 2xl:w-118 rounded-md lg:rounded-lg 
      xl:rounded-2xl px-4 sm:px-6 lg:px-8 2xl:px-10 py-4 xs:py-6 sm:py-8 xl:py-10"
    >
      <input type="hidden" name="phone" value={phone} />
      <p className="text-sm sm:text-base text-gray-800">{mockVerificationCode.title}</p>
      <div className="flex flex-col items-start gap-y-6">
        <div className="flex flex-col gap-y-3">
          <p className="text-xs lg:text-sm text-gray-900">کد تایید برای شماره {phone} پیامک شد</p>
          <div dir="ltr" className="flex gap-x-2.5 md:gap-x-4">
            {[1, 2, 3, 4, 5, 6].map((input, index) => (
              <Input
                key={input}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                className="h-9 xs:h-10 md:h-11 xl:h-13 rounded-sm sm:rounded-md text-center text-xs md:text-sm"
                id={`code-${input}`}
                name={`code-${input}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                onChange={(e) => {
                  if (e.target.value && index < 5) {
                    inputRefs.current[index + 1]?.focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                }}
              />
            ))}
          </div>
          {state?.errors?.code && (
            <p className="text-xs text-red-500 mt-1">{state.errors.code[0]}</p>
          )}
          {state?.message && <p className="text-xs text-red-500 mt-1">{state.message}</p>}
        </div>
        <Button variant={"ghost"} onClick={() => setPage("loginWith-password")}>
          <div className="flex items-center gap-x-1 sm:gap-x-2 lg:gap-x-3">
            <p className="text-xs text-blue-600">ورود با رمز عبور</p>
            <ChevronLeft className="size-3 text-blue-600" />
          </div>
        </Button>
      </div>
      <div className="flex flex-col gap-y-7 -mt-5">
        <div className="flex gap-x-1 justify-center">
          <p className="text-xs lg:text-sm text-gray-900">۱۰:۰۱</p>
          <p className="text-xs lg:text-sm text-gray-900">{mockVerificationCode.text}</p>
        </div>
        <div className="flex flex-col gap-y-2">
          <Button type="submit" variant={"shoppingCard"} size={"xl"}>
            <p className="text-xs sm:text-sm">تایید</p>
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
