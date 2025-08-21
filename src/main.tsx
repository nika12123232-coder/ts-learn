import "@ant-design/v5-patch-for-react-19"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { routeTree } from "./routeTree.gen"
import { Providers } from "./providers/providers"
import { NotFound } from "./layout/NotFound"

// Create a new router instance
const router = createRouter({
	routeTree,
	defaultNotFoundComponent: () => <NotFound />,
	/* defaultNotFoundComponent: (props) => <NotFound {...props} />, */
})

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router
	}
}
createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Providers>
			<RouterProvider router={router} />
		</Providers>
	</StrictMode>
)
