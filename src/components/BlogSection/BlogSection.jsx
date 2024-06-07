import Section from "../common/Section/Section";
import NewsCard from "../common/NewsCard/NewsCard";
import { Heading } from "@chakra-ui/react";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import { SwiperSlide } from "swiper/react";
import styles from "../common/Swiper/newsSwiper.module.css";
import SeeMoreLink from "../common/SeeMoreLink/SeeMoreLink";
import PropTypes from "prop-types";

import PhotosSwiper from "../common/Swiper/Swiper";

const STYLES = {
  container: {
    backgroundColor: "main.darkGrey",
  },
  newsPreTitle: {
    fontSize: 24,
    textAlign: "center",
    color: "main.logoGrey",
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  newsTitle: {
    maxWidth: "500px",
    margin: "16px auto 8px auto",
    fontSize: 42,
    lineHeight: "46px",
    color: "main.armyGreen",
    textAlign: "center",
    marginBottom: "48px",
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      margin: "8px auto",
      fontSize: 34,
      lineHeight: "36px",
    },
    "@media (max-width: 425px)": {
      fontSize: 32,
      lineHeight: "32px",
    },
  },
};

const BlogSection = ({ newsData }) => {
  return (
    <Section id="news" background={"main.darkGrey"}>
      <Heading sx={STYLES.newsPreTitle}>read the</Heading>
      <ArmyHeading sx={STYLES.newsTitle}>Latest News</ArmyHeading>

      <PhotosSwiper>
        {newsData?.length > 0 &&
          newsData.map((blog, index) => (
            <SwiperSlide key={index} className={styles.swiperSlide}>
              <NewsCard {...blog} />
            </SwiperSlide>
          ))}
      </PhotosSwiper>

      <SeeMoreLink href="/news" text="See all our latest" />
    </Section>
  );
};

export default BlogSection;

BlogSection.propTypes = {
  newsData: PropTypes.array,
};
