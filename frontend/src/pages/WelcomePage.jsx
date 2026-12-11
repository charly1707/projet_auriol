export default function WelcomePage({ onStart }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-overlay" />
      <div className="welcome-content">
        <p className="welcome-kicker">Ton espace, simplement.</p>
        <h1 className="welcome-title">Bienvenue sur Toodo</h1>
        <p className="welcome-text">
          Une petite application claire pour organiser tes tâches, une idée à la fois.
        </p>
        <button className="btn btn-primary btn-hero" type="button" onClick={onStart}>
          Commencer
        </button>
      </div>
      <p className="welcome-credit">Organise ta journée avec calme.</p>
    </div>
  );
}
