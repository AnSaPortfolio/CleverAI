import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "../hooks/auth";

export function ProtectedRoute() {
  const session = useSession();

  if (session.isPending) {
    return <p>Loading...</p>;
  }

   if (session.isError) {
    return (
      <div>
        <p>Failed to check authentication.</p>
        <button onClick={() => session.refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!session.data?.user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}