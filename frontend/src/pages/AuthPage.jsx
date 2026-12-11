import { useState } from "react";

export default function AuthPage({ onAuthSuccess, onBack }) {
  // "login" = connexion, "register" = inscription
  const [mode, setMode] = useState("login");
  // On stocke les valeurs des champs du formulaire
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Message d'erreur simple affiché sous le formulaire
  const [error, setError] = useState("");

  function handleSubmit(e) {
    // On empêche le rechargement de la page
    e.preventDefault();
    setError("");

    // Vérification simple des champs
    if (!email.trim() || !password.trim()) {
      setError("Merci de remplir l'email et le mot de passe.");
      return;
    }
    if (mode === "register" && !name.trim()) {
      setError("Merci d'indiquer ton nom pour créer un compte.");
      return;
    }
    if (password.trim().length < 4) {
      setError("Le mot de passe doit contenir au moins 4 caractères.");
      return;
    }

    // On prépare un petit objet utilisateur (démo côté frontend)
    const user = {
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
    };

    // On sauvegarde l'utilisateur dans le navigateur
    localStorage.setItem("toodo_user", JSON.stringify(user));
    // On prévient App.jsx que la connexion est réussie
    onAuthSuccess(user);
  }

  // Cette fonction change le mode (connexion <-> inscription)
  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
  }

  return (
    <div className="auth-screen">
      {/* La classe "login" ou "register" permet de changer la disposition des sections */}
      <div className={`auth-shell ${mode}`}>
        {/* Section image */}
        <div className="auth-visual">
          <div className="auth-visual-inner">
            <p className="auth-visual-kicker">Toodo</p>
            <h2 className="auth-visual-title">Un endroit calme pour tes idées.</h2>
            <p className="auth-visual-text">
              Organise tes journées, garde l'essentiel en tête et avance pas à pas.
            </p>
          </div>
          {/* Cette forme crée la ligne oblique de séparation */}
          <div className="auth-diagonal" aria-hidden="true" />
        </div>

        {/* Section formulaire */}
        <div className="auth-panel">
          <button className="link-back" type="button" onClick={onBack}>
            ← Retour
          </button>

          <div className="auth-panel-head">
            <p className="kicker">Espace personnel</p>
            <h1 className="auth-title">{mode === "login" ? "Connexion" : "Créer un compte"}</h1>
            <p className="auth-subtitle">
              {mode === "login"
                ? "Content de te revoir. Connecte-toi pour retrouver tes tâches."
                : "Quelques infos suffisent pour commencer."}
            </p>
          </div>

          {/* Boutons pour basculer entre connexion et inscription */}
          <div className="auth-switch">
            <button
              type="button"
              className={`auth-switch-btn ${mode === "login" ? "active" : ""}`}
              onClick={() => switchMode("login")}
            >
              Connexion
            </button>
            <button
              type="button"
              className={`auth-switch-btn ${mode === "register" ? "active" : ""}`}
              onClick={() => switchMode("register")}
            >
              Inscription
            </button>
            <span className={`auth-switch-indicator ${mode === "register" ? "right" : ""}`} aria-hidden="true" />
          </div>

          {/* Zone animée : la classe "swap" change selon le mode */}
          <div className={`auth-form-wrap ${mode}`}>
            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "register" && (
                <label className="field auth-field slide-field">
                  <span className="field-label">Nom</span>
                  <input
                    className="input"
                    type="text"
                    placeholder="Ton nom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
              )}

              <label className="field auth-field">
                <span className="field-label">Email</span>
                <input
                  className="input"
                  type="email"
                  placeholder="exemple@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label className="field auth-field">
                <span className="field-label">Mot de passe</span>
                <input
                  className="input"
                  type="password"
                  placeholder="Ton mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              {error && <p className="auth-error">{error}</p>}

              <button className="btn btn-primary auth-submit" type="submit">
                {mode === "login" ? "Se connecter" : "Créer mon compte"}
              </button>
            </form>

            <p className="auth-hint">
              {mode === "login" ? (
                <>Pas de compte ? <button type="button" className="inline-link" onClick={() => switchMode("register")}>Inscris-toi</button></>
              ) : (
                <>Déjà un compte ? <button type="button" className="inline-link" onClick={() => switchMode("login")}>Connecte-toi</button></>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
