
import { useNavigate } from "react-router-dom";
import { useSession } from "../../hooks/auth";
import s from "./PageNotFound.module.css";

export function PageNotFound() {
  const { data: session, isPending } = useSession();
  const navigate = useNavigate();

  if (isPending) {
    return (
      <main className={s.container}>
        <p className={s.loading}>Loading...</p>
      </main>
    );
  }

  const isLoggedIn = Boolean(session?.user);

  return (
    <main className={s.container}>
      <div className={s.content}>
        <span className={s.label}>PAGE NOT FOUND</span>

        <h1 className={s.errorCode}>404</h1>

        <h2 className={s.title}>
          Oops! Page not found.
        </h2>

        <p className={s.description}>
          The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <button
          type="button"
          className={s.button}
          onClick={() =>
            navigate(isLoggedIn ? "/" : "/login")
          }
        >
          {isLoggedIn ? "Back to chat" : "Go to login"}
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <span className={s.brand}>CleverAI</span>
    </main>
  );
}
