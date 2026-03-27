import heroImage from "../assets/vite.svg";

import "./Hero.css";

function Hero() {
	return (
		<section className="hero-sectionGlobal">
			<img src={heroImage} alt="je suis un hero" />
			<p>
				Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio
				neque mollitia voluptates deleniti iusto porro dolore excepturi cumque!
				Pariatur voluptate, possimus harum veritatis suscipit ea. Enim harum sed
				ipsum eius!Lorem
			</p>
		</section>
	);
}

export default Hero;
