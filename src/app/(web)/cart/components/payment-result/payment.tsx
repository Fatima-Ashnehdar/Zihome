/**@format */

import { PaymentDetails } from "./paymentDetails";
import { PaymentResult } from "./paymentResult";

export function Payment() {
  return (
    <section className="flex flex-col gap-y-6 mt-[16%]">
      <PaymentResult />
      <PaymentDetails />
    </section>
  );
}
