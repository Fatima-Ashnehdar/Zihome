"use client";

import { useEffect } from "react";

import { Descriptions } from "./components/descriptions/descriptions";
import { Warranty } from "./components/details/warranty";
import Details from "./components/details/details";
import { InsuranceDetails } from "./components/details/insurance";
import { ProductsSimilar } from "./components/products-similar/productsSimilar";
import { useParams } from "next/navigation";
import { useProductIdStore } from "@/store/useProductStore";

export default function ProductDetails() {
  const params = useParams<{ id: string }>();

  const fetchProduct = useProductIdStore((state) => state.fetchProduct);
  const product = useProductIdStore((state) => state.product);
  const loading = useProductIdStore((state) => state.loading);
  const error = useProductIdStore((state) => state.error);
  useEffect(() => {
    if (params.id) {
      fetchProduct(params.id);
    }
  }, [params.id, fetchProduct]);

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main dir="rtl" className="flex flex-col gap-y-12 px-30 py-8 mt-[13%] bg-nutral-50">
      <div className="flex gap-x-2">
        <p className="text-gray-500 text-base font-normal">
          زی هوم / خانه و آشپزخانه / ظروف پخت و پز /
        </p>
        <p className="text-gray-500 text-base font-normal">{product?.category} /</p>
        <p className="text-gray-900 text-base font-normal">{product?.name}</p>
      </div>

      <div className="flex gap-x-6">
        <Details />
        <div className="flex flex-col gap-y-5 w-[40%]">
          <InsuranceDetails />
          <Warranty />
        </div>
      </div>
      <ProductsSimilar />
      <Descriptions />
    </main>
  );
}
