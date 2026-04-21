import "./Login.css";
import { useState } from "react";
import googleIcon from "../../assets/icons/google-icon-logo-svgrepo-com.svg";
import microsoftIcon from "../../assets/icons/microsoft-svgrepo-com.svg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <header className="header">
        <div className="logo">
          <img src="/assets/icons/logos/Logo.png" alt="logo" />
          <span>cenoteando</span>
        </div>

        <input className="search" placeholder="Buscar" />

        <nav className="nav">
          <button>Comunidad</button>
          <button>Science</button>
          <button className="active">Data</button>
        </nav>
      </header>

      <main className="main">
        <div className="overlay"></div>

        <section className="content">
          {/* LEFT */}
          <div className="left">
            <h1>Cenoteando Data</h1>
            <p>
              Te damos la bienvenida a Cenoteando Data, el repositorio más grande
              de cenotes de la península de Yucatán.
            </p>
          </div>

          {/* RIGHT */}
          <div className="card">
            <h2>Iniciar sesión</h2>

            <div className="social">
              <button className="btn-social">
                <img src={googleIcon} alt="Google" width="100" />
                <span>Iniciar con Google</span>
              </button>

              <button className="btn-social">
                <img src={microsoftIcon} alt="Microsoft" width="100" />
                <span>Iniciar con Microsoft</span>
              </button>
            </div>

            <div className="divider"></div>

            <div className="form-group">
              <label>Correo electrónico</label>
              <input
                type="text"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="link">Olvidé mi contraseña</span>
            </div>

            <button className="primary">Ingresar</button>

            <div className="divider"></div>

            <div className="register-options">
              <div className="option">
                <div className="icon"></div>
                <span>Registrarse con código de invitación</span>
              </div>

              <div className="option">
                <div className="icon"></div>
                <span>Registrarse con correo electrónico</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Cenoteando © Todos los Derechos Reservados</span>
      </footer>
    </>
  );
}