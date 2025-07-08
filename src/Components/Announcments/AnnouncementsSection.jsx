import React from "react";
import { Megaphone } from "lucide-react"; // or use any icon you prefer
import { Element } from "react-scroll";

const AnnouncementsSection = () => {
  // Static example – replace with dynamic fetch later
  const announcements = [
    {
      id: 1,
      message: "🚨 New feature: Badge system is live!",
      date: "2025-07-08",
    },
    {
      id: 2,
      message: "📢 Maintenance scheduled for Friday 10PM–12AM.",
      date: "2025-07-07",
    },
  ];

  // If no announcements, return nothing
  if (!announcements.length) return null;

  return (
    <Element name="announcements" className="bg-yellow-50 border border-yellow-300 p-4 rounded shadow-sm mb-4">
      <div className="flex items-center gap-2 mb-2">
        <Megaphone className="text-yellow-700" />
        <h2 className="text-lg font-semibold text-yellow-800">Announcements</h2>
      </div>
      <ul className="space-y-2">
        {announcements.map((a) => (
          <li key={a.id} className="text-sm text-yellow-900">
            <span className="font-medium">{a.date}:</span> {a.message}
          </li>
        ))}
      </ul>
    </Element>
  );
};

export default AnnouncementsSection;
