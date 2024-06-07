import { Fragment } from "react";
import styles from "./hero-banner.module.css";
import Section from "../common/Section/Section";
import { Link } from "react-router-dom";
import { heroBannerCaptions } from "../../mock/heroBannerCaptions";
import { ArrowRightIcon } from "@chakra-ui/icons";

const HeroBanner = () => {
  return (
    <Section id="home" className={styles.herroBannerSection}>
      {heroBannerCaptions.map((slide, idx) => (
        <Fragment key={idx}>
          <article
            className={`${styles.imageWrapper} ${
              idx == 0
                ? styles.delay1
                : idx == 1
                ? styles.delay2
                : styles.delay3
            }`}
          >
            <img src={slide.image} alt="Hero banner image" placeholder="blur" />
          </article>
          <article className={`${styles.markup}`}>
            <div className={styles.titleWrapper}>
              <h1
                className={`${styles.title} ${
                  idx == 0
                    ? styles.delay1
                    : idx == 1
                    ? styles.delay2
                    : styles.delay3
                }`}
              >
                {slide.title}
              </h1>
            </div>
            <div
              className={`${styles.linkWrapper} ${
                idx == 0
                  ? styles.delay1
                  : idx == 1
                  ? styles.delay2
                  : styles.delay3
              }`}
            >
              {slide.linkTo[0] && (
                <Link to={slide.linkTo[0]}>
                  <ArrowRightIcon
                    fontSize="0.75rem"
                    verticalAlign="middle"
                    viewBox="0 0 28 28"
                    mr="0.5rem"
                  />{" "}
                  {slide.linkText[0]}
                </Link>
              )}
              {slide.linkTo?.[1] && (
                <Link to={slide.linkTo[1]}>
                  <ArrowRightIcon
                    fontSize="0.75rem"
                    verticalAlign="middle"
                    viewBox="0 0 28 28"
                    mr="0.5rem"
                  />{" "}
                  {slide.linkText?.[1]}
                </Link>
              )}
            </div>
          </article>
        </Fragment>
      ))}
    </Section>
  );
};

export default HeroBanner;
