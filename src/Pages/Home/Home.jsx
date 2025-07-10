import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import BannerSection from '../../Components/Banner/BannerSection';
import TagsSection from '../../Components/TagsSection/TagsSection';
import AnnouncementsSection from '../../Components/Announcments/AnnouncementsSection';
import PostsList from '../../Components/PostsList/PostsList';
import { Toaster } from 'react-hot-toast';
import MakeAdmin from '../../Components/MakeAdmin/MakeAdmin';

const Home = () => {
  const [selectedTag, setSelectedTag] = useState("");

  return (
    <div>
      <Helmet>
        <title>Home || Speakly</title>
      </Helmet>
      {/* Announcements and Banner */}
  <Toaster position="top-center" reverseOrder={false} />
      <BannerSection />
     <AnnouncementsSection />

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto px-4 py-6">
        {/* Sticky Sidebar */}
        <div className="md:col-span-3 hidden md:block">
          <div className="sticky top-24">
            <TagsSection selectedTag={selectedTag} setSelectedTag={setSelectedTag} />
          </div>
        </div>

        {/* Posts Content */}
        <div className="md:col-span-9 col-span-12">
          <PostsList selectedTag={selectedTag} />
        </div>
      </div>
    </div>
  );
};

export default Home;
