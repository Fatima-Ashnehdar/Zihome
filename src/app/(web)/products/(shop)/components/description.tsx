/** @format */

import { DESCRIPTION } from "../data/mock-products";

export function ProductDescription() {
  return (
    <section className="flex flex-col gap-y-6">
      <h2 className="text-base text-gray-950">{DESCRIPTION.title}</h2>
      {DESCRIPTION.paragraphs.map((paragraph) => (
        <p key={paragraph.id} className="text-gray-950 leading-7">
          {paragraph.text}
        </p>
      ))}
    </section>
  );
}
