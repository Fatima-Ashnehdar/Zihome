"use client";

/**@format */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useLoginStore } from "../store/useLoginStore";

import { mockChangePassword } from "../data/mock-login";

import { Eye, EyeOff } from "lucide-react";

import { changePassword } from "@/actions/auth";

import { useActionState, useState } from "react";

export function ChangePassword() {
  const setPage = useLoginStore((state) => state.setPage);
  const [showPasswordFirst, setShowPasswordFirst] = useState(false);
  const [showPasswordSecond, setShowPasswordSecond] = useState(false);
  const [state, action, pending] = useActionState(changePassword, undefined);
  return (
    <form
      action={action}
      className="flex flex-col gap-y-6 md:gap-y-8 2xl:gap-y-12 bg-white w-70 xs:w-90 md:w-100 lg:w-110 rounded-md lg:rounded-lg xl:rounded-2xl 
      px-4 sm:px-6 lg:px-8 2xl:px-10 py-4 sm:py-6 lg:py-5 xl:gap-y-6 2xl:py-10"
    >
      <p className="text-base text-gray-800">{mockChangePassword.title}</p>
      <div className="flex flex-col gap-y-5 2xl:gap-y-6">
        <div className="flex flex-col gap-y-2 relative">
          <p className="text-xs md:text-sm text-gray-900">{mockChangePassword.labelFirst}</p>
          <Input
            className="h-11 text-xs sm:text-sm lg:text-base rounded-md"
            id="password"
            name="password"
            type={showPasswordFirst ? "text" : "password"}
          />
          <Button
            type="button"
            variant="ghost"
            onClick={() => setShowPasswordFirst((prev) => !prev)}
            className="absolute top-7.5 lg:top-8.5 left-1"
          >
            {showPasswordFirst ? (
              <Eye className="size-4 lg:size-5 text-gray-500" />
            ) : (
              <EyeOff className="size-4 lg:size-5 text-gray-500" />
            )}
          </Button>
        </div>
        <div className="flex flex-col gap-y-2 px-3 lg:px-0">
          {mockChangePassword.lists.map((list) => (
            <li key={list.id} className="text-xs md:text-sm text-gray-600">
              {list.name}
            </li>
          ))}
        </div>
        <div className="flex flex-col gap-y-2 relative">
          <p className="text-xs md:text-sm text-gray-900">{mockChangePassword.labelSecond}</p>
          <Input
            className="h-11 text-xs sm:text-sm lg:text-base rounded-md"
            id="password"
            name="password"
            type={showPasswordSecond ? "text" : "password"}
          />
          <Button
            type="button"
            variant="ghost"
            onClick={() => setShowPasswordSecond((prev) => !prev)}
            className="absolute top-7.5 lg:top-8.5 left-1"
          >
            {showPasswordSecond ? (
              <Eye className="size-4 lg:size-5 text-gray-500" />
            ) : (
              <EyeOff className="size-4 lg:size-5 text-gray-500" />
            )}
          </Button>
        </div>
        <Button variant={"fillDisable"} size={"xl"} onClick={() => setPage("loginWith-password")}>
          <p className="text-xs sm:text-sm">تغییر رمز عبور</p>
        </Button>
      </div>
    </form>
  );
}
