import { useAuth } from "../auth/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Hola {user?.name || "usuario"}</p>
      <button onClick={logout}>Salir</button>
    </div>
  );
}