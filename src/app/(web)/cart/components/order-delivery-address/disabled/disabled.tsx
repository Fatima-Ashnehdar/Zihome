/**@format */

import { DisabledSendingProducts } from "./sendingProducts";
import { DisabledTabs } from "./tabs";

export function Disabled() {
  return (
    <section className="flex flex-col gap-y-7">
      <DisabledTabs />
      <DisabledSendingProducts />
    </section>
  );
}
