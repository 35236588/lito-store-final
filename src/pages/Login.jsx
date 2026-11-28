import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const correoLimpio = email.trim();
    if (!correoLimpio || password.length < 6) {
      setError(
        "Ingresa un correo válido y una contraseña de al menos 6 caracteres."
      );
      return;
    }

    setEnviando(true);
    try {
      if (esRegistro) {
        await register(correoLimpio, password);
      } else {
        await login(correoLimpio, password);
      }
      navigate("/");
    } catch (err) {
      console.error("Error de autenticación:", err?.code, err?.message, err);
      const codigo = err?.code || "desconocido";

      if (codigo === "auth/email-already-in-use") {
        setError("Ese correo ya está registrado.");
      } else if (
        codigo === "auth/invalid-credential" ||
        codigo === "auth/wrong-password" ||
        codigo === "auth/user-not-found"
      ) {
        setError(`Credenciales inválidas (${codigo}).`);
      } else if (codigo === "auth/too-many-requests") {
        setError(
          "Demasiados intentos seguidos. Espera un par de minutos y vuelve a intentar."
        );
      } else if (codigo === "auth/network-request-failed") {
        setError("Error de red al conectar con Firebase.");
      } else {
        setError(`No se pudo completar la autenticación (${codigo}).`);
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>{esRegistro ? "Registrarse" : "Iniciar sesión"}</h2>

        {error && <p className="error-msg">{error}</p>}

        <label htmlFor="login-email">Correo electrónico</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@gmail.com"
          required
        />

        <label htmlFor="login-password">Contraseña</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />

        <button
          type="submit"
          className="btn-primary full-width"
          disabled={enviando}
        >
          {enviando
            ? "Procesando..."
            : esRegistro
            ? "Registrarse"
            : "Ingresar"}
        </button>

        <button
          type="button"
          className="btn-link"
          onClick={() => {
            setEsRegistro((prev) => !prev);
            setError("");
          }}
        >
          {esRegistro
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Registrarse"}
        </button>
      </form>
    </section>
  );
}

export default Login;
