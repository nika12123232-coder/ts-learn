import { Button } from "antd"
import { MainLayout } from "./main-layout"
import { useNavigate } from "@tanstack/react-router"

export const NotFound = () => {
	const navigate = useNavigate()
	return (
		<MainLayout>
			<h1>404 Not Found</h1>
			<Button onClick={() => navigate({ to: "/" })} type="primary">
				Back to Home
			</Button>
		</MainLayout>
	)
}
