"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Filter, History, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { resetModifications } from "../[id]/functions";
import { SearchUserSchema } from "../schema";

interface UserFilterProps {
	onSearch: (name: string) => void;
}

export default function UserFilter({ onSearch }: UserFilterProps) {
	const queryClient = useQueryClient();
	const form = useForm<z.infer<typeof SearchUserSchema>>({
		resolver: zodResolver(SearchUserSchema),
		defaultValues: {
			name: "",
		},
	});

	const [modalOpen, setModalOpen] = useState(false);

	// Observa mudanças no campo de busca
	const nameValue = useWatch({
		control: form.control,
		name: "name",
	});

	// Aplica debounce nas mudanças
	useEffect(() => {
		const timer = setTimeout(() => {
			if (nameValue !== undefined) {
				onSearch(nameValue);
			}
		}, 1000);

		return () => clearTimeout(timer);
	}, [nameValue, onSearch]);

	const handleOpenChange = () => {
		setModalOpen((open) => !open);
	};

	const { mutateAsync: mutateResetModifications } = useMutation({
		mutationFn: async () => resetModifications(queryClient),
		onError: () => {
			toast.error("Erro ao resetar modificações. Por favor, tente novamente.");
		},
		onSuccess: () => {
			toast.success("Modificações resetadas com sucesso!");
			form.reset();
			setModalOpen(false);
		},
		mutationKey: ["reset-modifications"],
	});

	function onSubmit(data: z.infer<typeof SearchUserSchema>) {
		onSearch(data.name);
	}

	return (
		<div className="flex items-center gap-x-4">
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="flex w-full md:max-w-sm items-center gap-2 md:justify-between"
				>
					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem className="w-full">
								<FormControl>
									<Input
										placeholder="Filtrar usuários..."
										{...field}
										endIcon={Search}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									type="button"
									variant="outline"
									size="icon"
									className="rounded-full"
									onClick={() => handleOpenChange()}
								>
									<History className="size-4" />
								</Button>
							</TooltipTrigger>
							<TooltipContent
								className="bg-card text-card-foreground"
								arrow
								arrowClassName="bg-card text-card-foreground fill-card"
							>
								Invalidar modificações
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>

					<Dialog open={modalOpen} onOpenChange={handleOpenChange}>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Invalidar modificações</DialogTitle>
								<DialogDescription>
									Isso excluirá permanentemente suas modificações e não poderá
									ser desfeito. Tem certeza que deseja continuar?
								</DialogDescription>
							</DialogHeader>
							<DialogFooter>
								<Button
									type="button"
									variant="outline"
									onClick={() => handleOpenChange()}
								>
									Cancelar
								</Button>
								<Button
									type="button"
									onClick={() => mutateResetModifications()}
								>
									Confirmar
								</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</form>
			</Form>
		</div>
	);
}
