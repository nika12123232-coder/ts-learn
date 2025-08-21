import { ContactTable } from "@/components/contact/ContactTable"
import type { SearchParams } from "@/services/service.types"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/contacts/")({
	component: RouteComponent,
	validateSearch: () => (({}) as SearchParams),
})

function RouteComponent() {
	return (
		<>
			<ContactTable />
		</>
	)
}
