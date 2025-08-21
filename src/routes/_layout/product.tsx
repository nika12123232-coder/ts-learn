import { ProductTable } from "@/components/product/ProductTable";
import type { SearchParams } from "@/services/service.types";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/product")({
  component: RouteComponent,
  validateSearch: () => ({}) as SearchParams,
});

function RouteComponent() {
  return <ProductTable />;
}
