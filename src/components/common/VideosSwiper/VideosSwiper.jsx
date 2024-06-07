import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./videosSwiper.module.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import VideoSlide from "../VideoSlide/VideoSlide";
import { Keyboard, Pagination } from "swiper";
import SlideButtonNext from "./SlideNextButton";
import SlideButtonPrev from "./SlidePrevButton";
import PropTypes from "prop-types";

const VideosSwiper = ({ videos }) => {
  return (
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
      modules={[Keyboard, Pagination]}
      className={styles.swiper}
    >
      <SlideButtonNext />
      <SlideButtonPrev />

      {videos?.length > 0 &&
        videos.map((video, index) => (
          <SwiperSlide className={styles.slide} key={video.guid + index}>
            <VideoSlide video={video} />
          </SwiperSlide>
        ))}
    </Swiper>
  );
};

export default VideosSwiper;

VideosSwiper.propTypes = {
  videos: PropTypes.array,
};
