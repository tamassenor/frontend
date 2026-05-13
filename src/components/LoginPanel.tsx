import type React from "react";
import { useState } from "react";
import { login } from "../api";
import type { AuthUser } from "../types";

type Props = {
  user: AuthUser | null;
  onLogin: (token: string, user: AuthUser) => void;
  onLogout: () => void;
};

export function LoginPanel({ user, onLogin, onLogout }: Props) {
  const [username, setUsername] = useState("vip");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState<string | null>(null);

async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
  event.preventDefault();
  setError(null);

  try {
    const response = await login({ username, password });

    onLogin(response.token, {
      username: response.username,
      isVip: response.isVip,
      role: response.role
    });
  } catch (err) {
    setError(err instanceof Error ? err.message : "Login failed.");
  }
}

  if (user) {
    return (
      <section className="login-panel">
        <div>
          <strong>Signed in as {user.username}</strong>
          <p>
            Role: {user.role} · {user.isVip ? "VIP user" : "Regular user"}
          </p>
        </div>

        <button type="button" onClick={onLogout}>
          Logout
        </button>
      </section>
    );
  }

  return (
    <section className="login-panel">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>

        <p className="hint">
          Try <strong>vip / Password123!</strong> to access VIP-only events.
        </p>

        <label>
          Username
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </section>
  );
}