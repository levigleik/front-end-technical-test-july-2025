import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
export const getFirstLetterFromName = (name: string) => {
	if (!name) return "";
	if (name.length < 2) return name[0];
	if (name.split(" ").length === 1) return name[0];
	return name.split(" ")[0][0] + name.split(" ")[1][0];
};
