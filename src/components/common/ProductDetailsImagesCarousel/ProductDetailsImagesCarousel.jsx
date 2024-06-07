import { Box, Flex } from "@chakra-ui/react";
import PropTypes from "prop-types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import SlideButtonNext from "../VideosSwiper/SlideNextButton";
import SlideButtonPrev from "../VideosSwiper/SlidePrevButton";
import styles from "./productDetailsImagesCarousel.module.css";

const STYLES = {
  mainFlexWrapper: {
    background: "transparent",
    width: "100%",
    height: "fit-content",
    padding: "1rem",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    "& div:has(img)": {
      aspectRatio: "1/1",
      "& img": {
        objectFit: "cover",
        width: "100%",
      },
    },
  },
};

const ProductDetailsImagesCarousel = ({ images }) => {
  return (
    <Flex sx={STYLES.mainFlexWrapper}>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        grabCursor={false}
        keyboard={{
          enabled: true,
        }}
        pagination={{
          clickable: true,
        }}
        className={styles.swiper}
      >
        <SlideButtonNext />
        <SlideButtonPrev />

        {images?.length > 0 &&
          images?.map((image, index) => (
            <SwiperSlide className={styles.slide} key={image + index}>
              <Box
                boxSize="full"
                display="flex"
                alignItems="center"
                padding="2rem"
              >
                <img
                  src={`https://bvsq.mk/cdn/${image}`}
                  alt={`carousel image ${index}`}
                />
              </Box>
            </SwiperSlide>
          ))}
      </Swiper>
    </Flex>
  );
};

ProductDetailsImagesCarousel.propTypes = {
  images: PropTypes.array.isRequired,
};

export default ProductDetailsImagesCarousel;
