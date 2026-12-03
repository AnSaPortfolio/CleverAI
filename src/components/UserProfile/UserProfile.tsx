import { LogOut } from "lucide-react";
import { useSession, useSignOut } from "../../hooks/auth";
import s from "./UserProfile.module.css";
import type { MouseEvent } from "react";
import { toast } from "sonner";
import { Ring } from "../ring";
import { useNavigate } from "react-router-dom";

export function UserProfile() {
  const { data: session, isError, isPending, error } = useSession();
  const {
    mutate: logout,
    isError: isLogoutError,
    isPending: isLogoutPending,
    error: logoutError,
    isSuccess
  } = useSignOut();
const navigate = useNavigate();

  if (!session?.user) return null;

  if (isError) return <p>{error.message}</p>;
  if (isPending) return <p>Fetching user session...</p>;
  const email = session?.user.email;

  function handleLogout(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    const logoutCheck = confirm("Do you really want to sign out?")

    if(logoutCheck) {
    logout();
    }

    if (isLogoutError) {
      toast.error(logoutError?.message);
    }

    if(isSuccess) {
navigate("/login")
    }
  }

  return (
    <div className={s.wrapper}>
      {isLogoutPending && (
        <>
          <Ring /> <p className={s.status}>Signing out...</p>
        </>
      )}
      <button className={s.logoutBtn} onClick={handleLogout}>
        <LogOut />
      </button>
      <span className={s.email}>{email}</span>
    </div>
  );
}
