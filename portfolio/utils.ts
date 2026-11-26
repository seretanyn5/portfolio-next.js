type ClassValue =
	| string
	| number
	| false
	| null
	| undefined
	| ClassValue[]
	| Record<string, unknown>

function toClassNames(value: ClassValue): string {
	if (!value) return ""
	if (typeof value === "string" || typeof value === "number") return String(value)
	if (Array.isArray(value)) return value.map(toClassNames).filter(Boolean).join(" ")
	if (typeof value === "object") {
		return Object.entries(value)
			.filter(([, enabled]) => Boolean(enabled))
			.map(([name]) => name)
			.join(" ")
	}
	return ""
}

export function cn(...values: ClassValue[]): string {
	return values.map(toClassNames).filter(Boolean).join(" ")
}
