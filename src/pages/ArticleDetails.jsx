import { useParams } from "react-router";
import personnages from "../assets/data/personnages";
import { useState } from "react";
// http://localhost:5173/articles/4

function ArticleDetails() {
	const { id } = useParams();

	const [personnage, setPersonnage] = useState(
		personnages.find((personnage) => {
			return personnage.id === parseInt(id, 10);
		}),
	);

	return (
		<>
			<h1>Hello from Articles Details {personnage.nom}</h1>
			<p>{personnage.patronus}</p>
		</>
	);
}

export default ArticleDetails;
