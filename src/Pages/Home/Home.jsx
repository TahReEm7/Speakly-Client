import React from 'react';
import { Helmet } from 'react-helmet';
import BannerSection from '../../Components/Banner/BannerSection';
import { Tag } from 'lucide-react';
import TagsSection from '../../Components/TagsSection/TagsSection';
import AnnouncementsSection from '../../Components/Announcments/AnnouncementsSection';

const Home = () => {
    return (
        <div>
          <Helmet>
              <title>Home || Speakly</title>
            </Helmet>
            <BannerSection></BannerSection>
            <TagsSection></TagsSection>
            <AnnouncementsSection></AnnouncementsSection>
        </div>
    );
};

export default Home;