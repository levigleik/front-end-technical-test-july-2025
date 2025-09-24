"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
import { deleteUser } from "../[id]/functions";

export default function UserDelete({ id }: { id: number }) {
	const [modalOpen, setModalOpen] = useState(false);

	const handleOpenChange = () => {
		setModalOpen((open) => !open);
	};

	const queryClient = useQueryClient();

	const { mutateAsync: mutateDeleteUser } = useMutation({
		mutationFn: async (id: number) => deleteUser(queryClient, id),
		onError: () => {
			toast.error("Erro ao excluir usuário. Por favor, tente novamente.");
		},
		onSuccess: () => {
			toast.success("Usuário excluído com sucesso!");
		},
		mutationKey: ["delete-user"],
	});

	return (
		<Dialog open={modalOpen} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>
				<Button
					size="sm"
					variant="destructive"
					className="flex items-center gap-1"
				>
					<Trash2 className="h-4 w-4" /> Excluir
				</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Deletar usuário</DialogTitle>
					<DialogDescription>
						Isso excluirá permanentemente o usuário e não poderá ser desfeito.
						Tem certeza que deseja continuar?
					</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button type="button" variant="outline" onClick={handleOpenChange}>
						Cancelar
					</Button>
					<Button type="button" onClick={() => mutateDeleteUser(id)}>
						Confirmar
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
