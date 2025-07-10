import React, { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { Element } from "react-scroll";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const AnnouncementsSection = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await axiosSecure.get("/announcements");
        console.log("Fetched announcements:", res.data);
        setAnnouncements(res.data || []);
      } catch (err) {
        console.error("Failed to load announcements:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [axiosSecure]);

  // Hide section if no data and not loading
  if (!loading && announcements.length === 0) return null;

  return (
    <Element
      name="announcements"
      className="bg-yellow-50 border border-yellow-300 p-4 rounded shadow-sm mb-4"
    >
      <div className="flex items-center gap-2 mb-2">
        <Megaphone className="text-yellow-700" />
        <h2 className="text-lg font-semibold text-yellow-800">Announcements</h2>
      </div>

      {loading ? (
        <p className="text-sm text-yellow-700">Loading announcements...</p>
      ) : (
        <ul className="space-y-2">
          {announcements.map((a) => (
            <div
              key={a._id || a.id}
              className="text-sm text-yellow-900 flex flex-col gap-1 border-b-1 border-yellow-900 pb-2"
            >
              <div>
                <span className="font-medium">Date:</span>{" "}
                {new Date(a.createdAt).toISOString().split("T")[0]}
              </div>
              <div>
                <span className="font-medium">{a.title}:</span> {a.description}
              </div>
            </div>
          ))}
        </ul>
      )}
    </Element>
  );
};

export default AnnouncementsSection;
