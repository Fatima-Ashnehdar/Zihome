import logo from "@public/pictures/login/logo.png";

export const mockRegister = {
  title: "ورود | ثبت نام",
  text: "درود",
  note: "با ورود به زی‌هوم، شما شرایط استفاده و قوانین حریم خصوصی ما را می‌پذیرید. ",
  label: "لطفا شماره موبایل خود را وارد کنید",
};

export const mockVerificationCode = {
  title: "کد تایید",
  text: "مانده تا دریافت مجدد کد",
  note: "با ورود به زی‌هوم، شما شرایط استفاده و قوانین حریم خصوصی ما را می‌پذیرید. ",
  label: "کد تایید برای شماره ۰۹۱۲۶۹۹۶۷۵۵ پیامک شد",
};

export const mockLoginWithPassword = {
  title: "ورود با رمز عبور",
  label: "رمز عبور خود را وارد کنید",
};

export const mockChangePassword = {
  title: "تغییر رمز عبور",
  labelFirst: "رمز عبور جدید",
  labelSecond: "تکرار رمز عبور جدید",
  lists: [
    { id: 1, name: "شامل عدد" },
    { id: 2, name: "حداقل ۸ حرف" },
    { id: 3, name: "شامل علامت (ـ+*،×)" },
    { id: 4, name: "شامل یک حرف بزرگ و کوچک" },
  ],
};

export const mockLoginTitle = {
  title: "زیبایی به سبک",
  text: "متنوع ترین کالکشن خانه و آشپزخانه و دکوراسیون",
  image: logo,
};
