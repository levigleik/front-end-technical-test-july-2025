"use client";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ThemeSelector({ className }: { className?: string }) {
	const { setTheme, theme } = useTheme();

	const handleThemeChange = () => {
		const newTheme = theme === "dark" ? "light" : "dark";

		if (!document.startViewTransition) {
			setTheme(newTheme);
			return;
		}

		document.startViewTransition(() => {
			setTheme(newTheme);
		});
	};

	return (
		<Button
			variant="outline"
			onClick={handleThemeChange}
			className={cn("h-8 w-8 rounded-full p-0", className)}
			aria-label="Trocar tema"
			data-testid={theme === "dark" ? "sun-icon" : "moon-icon"}
			title={
				theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"
			}
		>
			{theme === "dark" ? <SunIcon /> : <MoonIcon />}
		</Button>
	);
}
