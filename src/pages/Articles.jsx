import { Link } from "react-router";

import CharacterCard from "../components/CharacterCard";

import personnages from "../assets/data/personnages";

function Articles() {
	return (
		<section>
			{personnages.map((personnage) => (
				<Link key={personnage.id} to={`/articles/${personnage.id}`}>
					<CharacterCard fullName={personnage.nom} house={personnage.maison} />
				</Link>
			))}
		</section>
	);
}

export default Articles;
