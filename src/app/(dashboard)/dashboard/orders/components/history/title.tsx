/**@format */

import { mockOrdersHistory } from "../../data/mock-orders";

export function HistoryTitle() {
  return (
    <div className="flex gap-x-4">
      {mockOrdersHistory.icon}
      <h2 className="text-base text-gray-900">{mockOrdersHistory.title}</h2>
    </div>
  );
}
