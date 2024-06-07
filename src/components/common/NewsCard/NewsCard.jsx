import { Box, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const generateStyles = (image) => ({
  container: {
    display: "block",
    width: "100%",
    aspectRatio: "1/1",
    "@media (max-width: 700px)": {
      aspectRatio: "16/11",
    },
  },
  card: {
    width: "100%",
    height: "100%",
    borderRadius: "8px",
    overflow: "hidden",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    padding: "20px 0",
  },
  image: {
    width: "100%",
    height: "100%",
    backgroundImage: `url(https://bvsq.mk/cdn/${image})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    position: "absolute",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    "&>div": {
      width: "100%",
      height: "100%",
      backgroundColor: "main.darkGrey",
      opacity: "0.4",
      transition: "opacity .3s linear, background .3s linear",
      background:
        "linear-gradient(135deg, rgba(31,31,31,1) 0%, rgba(31,31,31,1) 25%, rgba(31,31,31,1) 100%)",
      backdropFilter: "blur(200px) saturate(180%)",
    },
    ".container:hover &>div": {
      background:
        "linear-gradient(135deg, rgba(31,31,31,1) 0%,rgba(31,31,31,1) 25%, rgba(109,138,80,0.85) 100%)",
      opacity: "0.4",
    },
  },
  title: {
    fontSize: 20,
    color: "white",
    position: "relative",
    width: "75%",
    textAlign: "center",
    display: "-webkit-box",
    maxWidth: "75%",
    margin: "0 auto 8px auto",
    WebkitLineClamp: "2",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  description: {
    fontSize: 14,
    color: "white",
    position: "relative",
    display: "-webkit-box",
    maxWidth: "90%",
    margin: "0 auto 8px auto",
    WebkitLineClamp: "3",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    "@media (max-width: 700px)": {
      WebkitLineClamp: "3",
    },
  },
  cardFooter: {
    width: "90%",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  date: {
    width: "max-content",
    fontSize: "10px",
    color: "white",
    position: "relative",
    display: "block",
  },
  readMore: {
    width: "max-content",
    fontSize: "12px",
    color: "main.white",
    opacity: 0,
    position: "relative",
    transition: "opacity .2s linear",
    textAlign: "right",
    alignSelf: "flex-end",
    display: "block",
    ".container:hover &": {
      opacity: 1,
    },
  },
});

const NewsCard = ({ title, excerpt, id, thumbnail, created_at }) => {
  const STYLES = generateStyles(thumbnail);
  return (
    <Box
      as={Link}
      to={`/news/${id}`}
      sx={STYLES.container}
      className="container"
    >
      <Box as="article" sx={STYLES.card}>
        <Box as="figure" sx={STYLES.image}>
          <Box></Box>
        </Box>
        <Heading sx={STYLES.title}>{title}</Heading>
        <Text sx={STYLES.description}>{excerpt}</Text>
        <Box sx={STYLES.cardFooter}>
          <Text sx={STYLES.date}>{created_at}</Text>
          <Text sx={STYLES.readMore}>Read more</Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NewsCard;

NewsCard.propTypes = {
  title: PropTypes.string,
  excerpt: PropTypes.string,
  id: PropTypes.number,
  thumbnail: PropTypes.string,
  created_at: PropTypes.string,
};
