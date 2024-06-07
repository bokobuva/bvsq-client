import { useEffect, useState } from "react";
import styles from "./photosSwiper.module.css";
import { Swiper } from "swiper/react";
import "swiper/css";
import { EffectCards, EffectCoverflow, Keyboard } from "swiper/modules";
import PropTypes from "prop-types";

const PhotosSwiper = ({ children }) => {
  const [isLargerThan700, setIsLargerThan700] = useState(undefined);

  useEffect(() => {
    const isLarger = window.matchMedia("(min-width: 700px)");
    setIsLargerThan700(isLarger.matches);
  }, []);

  return (
    <>
      {isLargerThan700 && (
        <Swiper
          className={styles.mySwiper}
          spaceBetween={-40}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          modules={[EffectCoverflow, Keyboard]}
          keyboard={{
            enabled: true,
          }}
          coverflowEffect={{
            rotate: 25,
            stretch: 0,
            depth: 200,
            modifier: 1,
          }}
        >
          {children}
        </Swiper>
      )}
      {!isLargerThan700 && (
        <Swiper
          effect={"cards"}
          grabCursor={true}
          modules={[EffectCards]}
          className={styles.mySwiper}
          spaceBetween={-40}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
        >
          {children}
        </Swiper>
      )}
    </>
  );
};

export default PhotosSwiper;

PhotosSwiper.propTypes = {
  children: PropTypes.node,
};
