import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import useAxiosSecure from "./useAxiosSecure";

export default function useUserRoleByEmail() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRole = async () => {
    setLoading(true);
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

  useEffect(() => {
    if (authLoading || !user?.email) {
      setLoading(true);
      return;
    }
    fetchRole();
  }, [user?.email, authLoading, axiosSecure]);

  return { role, loading, refetch: fetchRole };
}
