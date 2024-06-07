import Section from "../common/Section/Section";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import { Heading, useTheme } from "@chakra-ui/react";
import { SwiperSlide } from "swiper/react";
import PhotoSlide from "../common/PhotoSlide/PhotoSlide";
import styles from "../common/Swiper/photosSwiper.module.css";
import SeeMoreLink from "../common/SeeMoreLink/SeeMoreLink";
import PhotosSwiper from "../common/Swiper/Swiper";
import PropTypes from "prop-types";

const generateStyles = (theme) => ({
  container: {
    paddingBottom: "30px",
  },
  galleryPreTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  galleryTitle: {
    maxWidth: "500px",
    margin: "16px auto 8px auto",
    fontSize: 42,
    lineHeight: "46px",
    color: theme.colors.main.armyGreen,
    textAlign: "center",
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
  gallerySubTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    marginBottom: "48px",
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
});

const GallerySection = ({ galleryData }) => {
  const theme = useTheme();
  const STYLES = generateStyles(theme);
  return (
    <Section
      as="section"
      id="gallery"
      background="linear-gradient(0deg, rgba(190,190,190,1) 0%, rgba(210, 210, 210, 1) 30%, rgba(210, 210, 210, 1) 100%)"
      sx={STYLES.container}
    >
      <Heading sx={STYLES.galleryPreTitle}>explore our</Heading>
      <ArmyHeading sx={STYLES.galleryTitle}>Gallery</ArmyHeading>
      <Heading sx={STYLES.gallerySubTitle}>
        and see what we are all about
      </Heading>
      <PhotosSwiper
        coverflowEffect={{
          rotate: 35,
          stretch: 0,
          depth: 200,
          modifier: 1,
        }}
      >
        {galleryData?.length > 0 &&
          galleryData.map((slide) => (
            <SwiperSlide key={slide} className={styles.swiperSlide}>
              <PhotoSlide id={slide} src={slide} alt={slide} />
            </SwiperSlide>
          ))}
      </PhotosSwiper>
      <SeeMoreLink href="gallery" text="See all our photos" />
    </Section>
  );
};

export default GallerySection;

GallerySection.propTypes = {
  galleryData: PropTypes.array,
};
