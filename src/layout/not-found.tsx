import { type NotFoundRouteProps, useRouter } from "@tanstack/react-router"
import { Button, Flex, Result, Space } from "antd"
import { type FC, type PropsWithChildren } from "react"

import { MainLayout } from "./main-layout"
import { ArrowLeftOutlined } from "@ant-design/icons"

const NotFound: FC<PropsWithChildren<NotFoundRouteProps>> = ({ children }) => {
	const router = useRouter()

	return (
		<MainLayout>
			<Flex align={"center"} justify={"center"} style={{ height: "100vh" }}>
				<Result
					status={"404"}
					title={"404"}
					extra={
						<Space>
							<Button
								icon={<ArrowLeftOutlined className="size-4" />}
								type={"primary"}
								onClick={() => router.history.back()}
							>
								Назад
							</Button>
							<Button type={"link"} onClick={() => router.history.replace("/")}>
								На главную
							</Button>
						</Space>
					}
				>
					<div>
						{children || <p>Страница, которую вы ищете, не существует.</p>}
					</div>
				</Result>
			</Flex>
		</MainLayout>
	)
}

export { NotFound }
