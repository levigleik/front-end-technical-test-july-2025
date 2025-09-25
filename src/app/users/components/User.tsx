import { Edit, Mail, MapPin, Pencil, Trash2, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getFirstLetterFromName } from "@/lib/utils";
import UserDelete from "./UserDelete";

interface UserCompProps {
	user: {
		id: number;
		name: string;
		email: string;
		city?: string;
	}; // deixei apenas o que é necessário para o componente, princípio de SOLID
}

export default function UserComp({ user }: UserCompProps) {
	return (
		<Card className="bg-card border-2 shadow-lg hover:shadow-xl transition-shadow">
			<CardContent>
				<div className="flex md:items-center justify-between md:flex-row flex-col gap-4">
					<div className="flex items-center gap-4">
						<div className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary font-bold shrink-0">
							{getFirstLetterFromName(user.name)}
						</div>
						<div>
							<span className="block font-bold">{user.name}</span>
							<span className="block text-sm text-muted-foreground">
								{user.email} {user.city ? `· ${user.city}` : ""}
							</span>
						</div>
					</div>
					<div className="flex justify-end gap-3 mt-4">
						<Button
							size="sm"
							variant="outline"
							className="flex items-center gap-1"
							asChild
						>
							<Link href={`/users/${user.id}`}>
								<Edit />
								Editar
							</Link>
						</Button>
						<UserDelete id={user.id} />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
