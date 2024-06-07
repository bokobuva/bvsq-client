import { useEffect, useState } from "react";
import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { Box, Text } from "@chakra-ui/react";
import { SwiperSlide } from "swiper/react";
import styles from "../common/Swiper/newsSwiper.module.css";
import NewsCard from "../common/NewsCard/NewsCard";
import { API } from "../../constants/API";

import PhotosSwiper from "../common/Swiper/Swiper";
import { useParams } from "react-router";

const generateStyles = (image) => ({
  section: {
    paddingTop: "1px",
    "@media (max-width: 425px)": {
      paddingTop: "0px",
    },
  },
  container: {
    positioon: "relative",
    "@media (max-width: 425px)": {
      padding: "0px",
    },
  },
  image: {
    width: "100%",
    aspectRatio: "16/10",
    backgroundImage: `url(https://bvsq.mk/cdn/${image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderBottomLeftRadius: "34px",
    borderBottomRightRadius: "34px",
  },
  article: {
    width: "90%",
    backgroundColor: "main.white",
    borderRadius: "34px",
    margin: "-50px auto 70px auto",
    padding: "3rem 6rem 4rem 6rem",
    boxShadow: "0px 0px 14px 1px rgba(0,0,0,0.16)",
    position: "relative",
    "&> figure": {
      width: "100%",
      margin: "2.5rem auto",
      "&>img": {
        borderRadius: "8px",
      },
    },
    "&>ul, &>ol": {
      listStyleType: "none",
    },
    h1: {
      fontSize: "1.7rem",
    },
    h2: {
      fontSize: "1.5rem",
    },
    h3: {
      fontSize: "1.3rem",
    },
    h4: {
      fontSize: "1.2rem",
    },
    h5: {
      fontSize: "1.1rem",
    },
    h6: {
      fontSize: "1rem",
    },
    "h1,h2,h3,h4,h5,h6": {
      fontWeight: "bold",
    },
    blockquote: {
      borderLeft: "5px solid",
      borderColor: "main.armyGreen",
      fontStyle: "italic",
      marginLeft: 0,
      marginRight: 0,
      overflow: "hidden",
      paddingLeft: "1.5em",
      paddingRight: "1.5em",
    },
  },
  title: {
    maxWidth: "500px",
    margin: "0px auto 48px auto",
    fontSize: 32,
    lineHeight: "46px",
    color: "main.armyGreen",
    textAlign: "center",
    marginBottom: "48px",
    position: "relative",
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
  date: {
    position: "absolute",
    top: "-40px",
    left: "40px",
    background:
      "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 60%, rgba(255,255,255,0) 100%)",
    padding: "4px 16px",
    fontWeight: "700",
  },
  readMoreNews: {
    width: "90%",
    margin: "0 auto 40px auto",
    fontSize: 32,
    lineHeight: "46px",
    fontWeight: "bold",
    color: "main.armyGreen",
  },
});

const NewsArticle = () => {
  const [blog, setBlog] = useState({});
  const [newsData, setNewsData] = useState({});
  const params = useParams();

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "getNewsArticle", { ID: params.blogId }))
      .then((response) =>
        setBlog({
          ...response.data,
          created_at: new Date(response.data.created_at),
        })
      )
      .catch((error) => console.error(error));
  }, [params]);

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "allNews"))
      .then((response) => setNewsData(response.data))
      .catch((error) => console.error(error));
  }, []);

  const STYLES = generateStyles(blog?.thumbnail);

  return (
    <Section sx={STYLES.section}>
      <ThemeContainer sx={STYLES.container}>
        <Box as="figure" sx={STYLES.image}></Box>
        <Box as="article" sx={STYLES.article}>
          <div dangerouslySetInnerHTML={{ __html: blog?.html }} />
          <Text sx={STYLES.date}>
            {blog?.created_at?.getDate()}/{blog?.created_at?.getMonth()}/
            {blog?.created_at?.getFullYear()}
          </Text>
        </Box>
        <Text sx={STYLES.readMoreNews}>More of our latest:</Text>
      </ThemeContainer>

      <PhotosSwiper>
        {newsData?.length > 0 &&
          newsData.map((blog, index) => (
            <SwiperSlide key={index} className={styles.swiperSlide}>
              <NewsCard {...blog} />
            </SwiperSlide>
          ))}
      </PhotosSwiper>
    </Section>
  );
};

export default NewsArticle;
