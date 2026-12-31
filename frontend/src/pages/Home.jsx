import { useState } from "react";
import { Link } from "react-router";
import catSprite from "../assets/search-cat.png";
import dogSprite from "../assets/search-dog.png";
import "./Home.css";

// TODO: fill in each teammate. Set `photo` to an imported image
// (e.g. `import maya from "../assets/team/maya.jpg"`) to replace the sprite,
// and `linkedin` to a full https://www.linkedin.com/in/... URL.
const team = [
  { name: "[Your name]", photo: null, linkedin: "", why: "[Why I'm building this]", sprite: catSprite },
  { name: "[Teammate name]", photo: null, linkedin: "", why: "[Why I'm building this]", sprite: dogSprite },
];

const audiences = [
  {
    title: "Learners",
    text: "Study ASL at your own pace and track your progress.",
  },
  {
    title: "Students",
    text: "Join your class, complete assignments, and get feedback.",
    soon: true,
  },
  {
    title: "Instructors",
    text: "Assign signs, review practice, and see class progress.",
    soon: true,
  },
];

const steps = [
  {
    title: "Make an account",
    text: "Sign up with your email so your progress is saved. Log out any time to keep your account private.",
    soon: true,
  },
  {
    title: "Explore the dictionary",
    text: "Search for a sign by word, browse by letter or topic, and suggest words we're missing.",
    link: { to: "/dictionary", label: "Open the dictionary" },
  },
  {
    title: "Practice signing",
    text: "Record yourself signing, then watch it side by side with the demo to check your form.",
    soon: true,
  },
];

function ComingSoon() {
  return <span className="home-soon">Coming soon</span>;
}

// Same behaviour as the dictionary's SearchPet: roams via CSS, hops when clicked.
function HomePet({ name, sprite }) {
  function greet(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const image = event.currentTarget.querySelector("img");
    image.getAnimations().forEach((animation) => animation.cancel());
    image.animate(
      [{ translate: "0 0" }, { translate: "0 -12px" }, { translate: "0 0" }],
      { duration: 380, easing: "ease-in-out" },
    );
  }

  return (
    <button
      type="button"
      className={`home-pet home-pet--${name}`}
      aria-label={`Say hi to the ${name}`}
      onClick={greet}
    >
      <span className="home-pet-step">
        <img src={sprite} alt="" draggable="false" />
      </span>
    </button>
  );
}

export default function Home() {
  const [petsPaused, setPetsPaused] = useState(false);

  return (
    <main className="home">
      <header className="home-hero">
        <h1>ASL Vision</h1>
        <p className="home-tagline">
          Learn American Sign Language at your own pace: look up signs,
          watch demonstrations, and practice outside the classroom.
        </p>
        <p className="home-tagline">
          Whether you're learning ASL on your own, taking a class, or teaching
          one, ASL Vision helps you practice between lessons.
        </p>
        <div className="home-stage" data-pets-paused={petsPaused}>
          <div className="home-actions">
            <Link className="home-button home-button--primary" to="/dictionary">
              Open the sign library
            </Link>
            <span className="home-button home-button--glass" aria-disabled="true">
              Sign up <ComingSoon />
            </span>
          </div>
          <HomePet name="cat" sprite={catSprite} />
          <HomePet name="dog" sprite={dogSprite} />
          <button
            className="home-pet-motion"
            type="button"
            aria-label="Pause pet animations"
            aria-pressed={petsPaused}
            title={petsPaused ? "Resume pets" : "Pause pets"}
            onClick={() => setPetsPaused((paused) => !paused)}
          />
        </div>
      </header>

      <section className="home-section" aria-labelledby="audience-heading">
        <h2 id="audience-heading">Who it's for</h2>
        <ul className="home-cards home-audiences">
          {audiences.map((audience) => (
            <li key={audience.title} className="home-card">
              <h3>{audience.title}</h3>
              <p>{audience.text}</p>
              {audience.soon && <ComingSoon />}
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="how-heading">
        <h2 id="how-heading">How to use</h2>
        <ol className="home-cards home-steps">
          {steps.map((step, index) => (
            <li key={step.title} className="home-card">
              <span className="home-step-number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {step.soon && <ComingSoon />}
              {step.link && <Link to={step.link.to}>{step.link.label}</Link>}
            </li>
          ))}
        </ol>
      </section>

      <section className="home-section" aria-labelledby="team-heading">
        <h2 id="team-heading">Meet the team</h2>
        <ul className="home-cards home-team">
          {team.map((member, index) => (
            <li key={index} className="home-card">
              <div className="home-headshot">
                {member.photo
                  ? <img src={member.photo} alt={`Photo of ${member.name}`} />
                  : <img className="home-headshot-sprite" src={member.sprite} alt="" draggable="false" />}
              </div>
              <h3>{member.name}</h3>
              {member.linkedin
                ? <a href={member.linkedin}>LinkedIn</a>
                : <span className="home-placeholder">[LinkedIn link]</span>}
              <p>{member.why}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
