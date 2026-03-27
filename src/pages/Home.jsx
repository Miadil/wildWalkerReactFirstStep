import CharacterCard from "../components/CharacterCard";
import Hero from "../components/Hero";

import "./Home.css";

const personnages = [
	{
		id: 1,
		nom: "Harry Potter",
		surnom: "Le Garçon qui a Survécu",
		dateNaissance: "31 juillet 1980",
		maison: "Gryffondor",
		baguette: "Bois de houx, 28 cm, plume de phénix",
		patronus: "Cerf",
		statut: "Sang-mêlé",
		role: "Protagoniste principal",
		famille: {
			pere: "James Potter",
			mere: "Lily Potter (née Evans)",
			parrain: "Sirius Black",
		},
		competences: [
			"Quidditch (attrapeur)",
			"Sorts de défense",
			"Occlumencie partielle",
			"Parseltongue",
		],
		description:
			"Jeune sorcier célèbre pour avoir survécu à la malédiction Avada Kedavra de Voldemort étant bébé.",
	},
	{
		id: 2,
		nom: "Hermione Granger",
		surnom: null,
		dateNaissance: "19 septembre 1979",
		maison: "Gryffondor",
		baguette: "Bois de vigne, 27 cm, cœur de dragon",
		patronus: "Loutre",
		statut: "Née-Moldue (sang de bourbe)",
		role: "Meilleure amie de Harry, génie magique",
		famille: {
			pere: "Mr. Granger (dentiste)",
			mere: "Mrs. Granger (dentiste)",
		},
		competences: [
			"Mémorisation exceptionnelle",
			"Lancement de sorts avancés",
			"Retourneur de temps",
			"Herbe-à-chat",
		],
		description:
			"La meilleure élève de Poudlard, connue pour son intelligence hors norme et sa maîtrise des sorts.",
	},
	{
		id: 3,
		nom: "Ronald Weasley",
		surnom: "Ron",
		dateNaissance: "1er mars 1980",
		maison: "Gryffondor",
		baguette: "Bois de saule, 35 cm, crin de licorne",
		patronus: "Jack Russell Terrier",
		statut: "Pur-sang",
		role: "Meilleur ami de Harry",
		famille: {
			pere: "Arthur Weasley",
			mere: "Molly Weasley",
			freresSoeurs: ["Bill", "Charlie", "Percy", "Fred", "George", "Ginny"],
		},
		competences: [
			"Quidditch (gardien)",
			"Échecs des sorciers",
			"Loyauté indéfectible",
		],
		description:
			"Issu d'une grande famille de sorciers, Ron est le fidèle compagnon de Harry, courageux malgré ses doutes.",
	},
	{
		id: 4,
		nom: "Albus Dumbledore",
		surnom: "Le plus grand sorcier de son temps",
		dateNaissance: "Été 1881",
		maison: "Gryffondor (ancien élève)",
		baguette: "Baguette de Sureau",
		patronus: "Phénix",
		statut: "Pur-sang",
		role: "Directeur de Poudlard, mentor de Harry",
		famille: {
			pere: "Percival Dumbledore",
			mere: "Kendra Dumbledore",
			frere: "Abelforth Dumbledore",
			soeur: "Ariana Dumbledore (décédée)",
		},
		competences: [
			"Magie de très haut niveau",
			"Occlumencie & Légilimencie",
			"Transformation",
			"Stratégie",
		],
		description:
			"Directeur de Poudlard, considéré comme le plus grand sorcier de son époque. Mentor bienveillant mais mystérieux.",
	},
	{
		id: 5,
		nom: "Tom Jedusor",
		nomComplet: "Lord Voldemort",
		surnom: "Celui-dont-on-ne-doit-pas-prononcer-le-nom",
		dateNaissance: "31 décembre 1926",
		maison: "Serpentard (ancien élève)",
		baguette: "If, 35 cm, plume de phénix (jumelle de celle de Harry)",
		patronus: null,
		statut: "Sang-mêlé",
		role: "Antagoniste principal",
		famille: {
			pere: "Tom Jedusor Sr. (Moldu)",
			mere: "Merope Gaunt (décédée à la naissance)",
		},
		competences: [
			"Parseltongue",
			"Légilimencie avancée",
			"Vol sans balai",
			"Horcruxes",
		],
		description:
			"Le sorcier des ténèbres le plus puissant de tous les temps, cherchant l'immortalité et la domination sur le monde des sorciers.",
	},
	{
		id: 6,
		nom: "Severus Rogue",
		surnom: "Le Prince de Sang-Mêlé",
		dateNaissance: "9 janvier 1960",
		maison: "Serpentard (ancien élève)",
		baguette: "Inconnue",
		patronus: "Biche",
		statut: "Sang-mêlé",
		role: "Professeur de potions, puis directeur de Poudlard",
		famille: {
			pere: "Tobias Rogue (Moldu)",
			mere: "Eileen Prince (sorcière)",
		},
		competences: [
			"Potions",
			"Légilimencie",
			"Occlumencie",
			"Création de sorts",
			"Double agent",
		],
		description:
			"Personnage ambigu et complexe, professeur sévère cachant un profond amour pour Lily Potter et une loyauté secrète envers Dumbledore.",
	},
	{
		id: 7,
		nom: "Sirius Black",
		surnom: "Patmol",
		dateNaissance: "3 novembre 1959",
		maison: "Gryffondor",
		baguette: "Inconnue",
		patronus: "Chien",
		statut: "Pur-sang",
		role: "Parrain de Harry, Animagus",
		famille: {
			cousin: "Bellatrix Lestrange",
			frere: "Regulus Black (décédé)",
		},
		competences: [
			"Transformation en chien (Animagus)",
			"Magie de défense",
			"Motard volant",
		],
		description:
			"Meilleur ami de James Potter et parrain de Harry, injustement emprisonné à Azkaban pendant 12 ans.",
	},
];

function Home() {
	return (
		<>
			<Hero />

			{/* ici Je vais afficher les différents personnages d'Harry Potter. */}
			<section className="Home-secCharacters">
				{/* V2 .map */}
				{personnages.map((personnage) => {
					return (
						<CharacterCard
							fullName={personnage.nom}
							house={personnage.maison}
							key={personnage.id}
						/>
					);
				})}
				{/* V1 a la main */}
				{/* <CharacterCard fullName="harry potter" house="Gryffondor" />
			<CharacterCard fullName="hermione Granger" house="Gryffondor" />
			<CharacterCard fullName="drago malfoy" house="serpentard" /> */}
			</section>
		</>
	);
}

export default Home;
