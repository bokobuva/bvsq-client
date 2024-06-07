import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { Heading, Text, useTheme } from "@chakra-ui/react";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import { Link } from "react-router-dom";
import VideoSlide from "../common/VideoSlide/VideoSlide";
import { SwiperSlide } from "swiper/react";
import styles from "../common/Swiper/newsSwiper.module.css";
import PropTypes from "prop-types";
import Swiper from "../common/Swiper/Swiper";

const generateStyles = (theme) => ({
  container: {
    background: theme.colors.main.darkGrey,
  },
  ourLatestVideos: {
    maxWidth: "500px",
    margin: "0px auto 8px auto",
    lineHeight: "44px",
    fontSize: 42,
    color: theme.colors.main.lightGrey,
    textAlign: "center",
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      margin: "16px auto 6px auto",
      fontSize: 34,
      lineHeight: "40px",
    },
    "@media (max-width: 425px)": {
      fontSize: 26,
      lineHeight: "32px",
    },
  },
  kickass: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    marginBottom: "16px",
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  videosContainer: {
    width: "100%",
    height: "250px",
    position: "relative",
    display: "flex",
    scrollSnapStop: "always",
  },
  youtubeChannelContainer: {
    padding: 0,
  },
  youtubeChannel: {
    color: theme.colors.main.white,
    textAlign: "right",
    maxWidth: "1030px",
    marginTop: "50px",
    a: {
      color: theme.colors.main.armyGreenLight,
    },
    "@media (max-width: 1030px)": {
      width: "90%",
      margin: "30px auto 0 auto",
    },
  },
});

const VideosSection = ({ YTchannel }) => {
  const theme = useTheme();
  const STYLES = generateStyles(theme);

  return (
    <Section as="section" id="videos" sx={STYLES.container}>
      <ThemeContainer>
        <ArmyHeading sx={STYLES.ourLatestVideos}>OUR LATEST VIDEOS</ArmyHeading>
        <Heading sx={STYLES.kickass}>Where we kick some ass</Heading>
        Videos section
      </ThemeContainer>
      <Swiper>
        {YTchannel?.items?.length > 0 &&
          YTchannel.items.map((video, index) => (
            <SwiperSlide key={index} className={styles.swiperSlide}>
              <VideoSlide id={index} key={index} video={video} />
            </SwiperSlide>
          ))}
      </Swiper>
      <ThemeContainer sx={STYLES.youtubeChannelContainer}>
        <Text sx={STYLES.youtubeChannel}>
          See all our videos on our
          {YTchannel?.feed?.link && (
            <Link to={YTchannel?.feed?.link} target="_blank">
              {" "}
              YouTube channel
            </Link>
          )}
        </Text>
      </ThemeContainer>
    </Section>
  );
};

export default VideosSection;

VideosSection.propTypes = {
  YTchannel: PropTypes.object,
};
