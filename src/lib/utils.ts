import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
export const getFirstLetterFromName = (name: string) =>
	name.split(" ")[0][0] + name.split(" ")[1][0];
