/**@format */

import { OrdersHistory } from "./components/history/history";
import { OrdersTitle } from "./components/title";

export default function DashboardOrders() {
  return (
    <main className="flex flex-col gap-y-5">
      <OrdersTitle />
      <OrdersHistory />
    </main>
  );
}
