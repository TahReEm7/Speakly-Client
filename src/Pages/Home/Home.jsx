import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import BannerSection from '../../Components/Banner/BannerSection';
import TagsSection from '../../Components/TagsSection/TagsSection';
import AnnouncementsSection from '../../Components/Announcments/AnnouncementsSection';
import PostsList from '../../Components/PostsList/PostsList';
import { Toaster } from 'react-hot-toast';



const Home = () => {
  const [selectedTag, setSelectedTag] = useState("");
  const [searchText, setSearchText] = useState(""); // ✅ new state
  return (
    <div>
      <Helmet>
        <title>Home || Speakly</title>
      </Helmet>
      <Toaster position="top-center" reverseOrder={false} />
   
      {/* Pass setSearchText function as onSearch prop */}
      <BannerSection onSearch={setSearchText} />
      <AnnouncementsSection />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto px-4 py-6">
        <div className="md:col-span-3 hidden md:block">
          <div className="sticky top-24">
            <TagsSection selectedTag={selectedTag} setSelectedTag={setSelectedTag} />
          </div>
        </div>

        <div className="md:col-span-9 col-span-12">
          {/* Pass selectedTag and searchText to PostsList */}
          <PostsList selectedTag={selectedTag} searchText={searchText} />
        </div>
      </div>
    </div>
  );
};

export default Home;
