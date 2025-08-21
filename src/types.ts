export type UserResponse = {
	user: {
		id: number
		name: string
		category: {
			id: number
			categ: string
		}
	}
}

export const user: UserResponse["user"]["category"] = {
	id: 123,
	categ: "21312",
}
