import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import useAxiosSecure from "./useAxiosSecure";

export default function useUserRoleByEmail() {
  const { user, loading: authLoading } = useContext(AuthContext); // include auth loading state
  const axiosSecure = useAxiosSecure();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading || !user?.email) return;

    const fetchRole = async () => {
      try {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setRole(res.data?.role || "user");
      } catch (err) {
        console.error("Failed to fetch user role:", err);
        setRole("user");
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [user?.email, authLoading, axiosSecure]);

  return { role, loading };
}
