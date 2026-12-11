/**@format */

import { CreditCard } from "lucide-react";

import { transactionTitle } from "../../data/mock-wallet";

export function TransactionsTitle() {
  return (
    <section className="flex items-center gap-x-2">
      <CreditCard className="text-gray-600" />
      <h2 className="text-base text-gray-900">{transactionTitle.title}</h2>
    </section>
  );
}
