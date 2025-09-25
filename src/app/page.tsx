import Charts from "@/app/components/Charts";

export default function Home() {
	return (
		<div className="container mx-auto py-12">
			<section className="max-w-3xl mx-auto text-center mb-12">
				<h2 className="text-3xl mb-4">Bem vindo ao Gerenciador de Usuários</h2>
				<p className="mb-6">
					Tudo que você precisa para gerenciar seus usuários de forma eficiente
					em um só lugar.
				</p>
			</section>
			<Charts />
		</div>
	);
}
