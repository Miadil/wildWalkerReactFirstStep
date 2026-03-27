import "./CharacterCard.css";

function CharacterCard({ fullName, house }) {
	return (
		<div className="cCard-divGlobal">
			<h2>{fullName}</h2>
			<p>{house}</p>
		</div>
	);
}

export default CharacterCard;
