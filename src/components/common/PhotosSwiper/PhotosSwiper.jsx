"use client";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import styles from "./photosSwiper.module.css";
import { Swiper } from "swiper/react";
import "swiper/css";
import { EffectCards, EffectCoverflow, Keyboard } from "swiper";

const PhotosSwiper = ({ children }) => {
  const [isLargerThan700, setIsLargerThan700] = useState(undefined);

  useEffect(() => {
    const handleResize = () => {
      const isLarger = window.matchMedia("(min-width: 700px)");
      setIsLargerThan700(isLarger.matches);
    };

    // Set the initial value
    handleResize();

    // Add the event listener
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isLargerThan700 ? (
        <Swiper
          className={styles.mySwiper}
          spaceBetween={-40}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          modules={[EffectCoverflow, Keyboard]}
          loop={true}
          keyboard={{
            enabled: true,
          }}
          coverflowEffect={{
            rotate: 35,
            stretch: 0,
            depth: 200,
            modifier: 1,
          }}
        >
          {children}
        </Swiper>
      ) : (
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

PhotosSwiper.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PhotosSwiper;
