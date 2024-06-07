import {
  Box,
  Heading,
  ListItem,
  UnorderedList,
  Text,
  useTheme,
} from "@chakra-ui/react";
import PropTypes from "prop-types";
import ArmyHeading from "../ArmyHeading/ArmyHeading";

const generateStyles = (backgroundImage, theme) => ({
  gamePricingCardContainer: {
    width: "100%",
    aspectRatio: "9 / 12",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    borderRadius: "8px",
    padding: "5% 0",
    "h1, h2, h3, h4, h5, h6, p, span, li": {
      color: theme.colors.main.armyGreenDark,
    },
    "&:hover": {
      "&>.backgroundImage": {
        filter: "blur(2px)",
        backgroundSize: "cover",
      },
      "&>.overlay": {
        background:
          "linear-gradient(135deg, rgba(250,250,250,0.4) 0%,rgba(250,250,250,0.6) 15%, rgba(109,138,80,0.85) 100%)",
        scale: "2",
      },
      "h1, h2, h3, h4, h5, h6, p, span, li": {
        color: theme.colors.main.white,
      },
    },
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      aspectRatio: "9/10",
      "&:hover": {
        "&>.backgroundImage": {
          filter: "blur(2px)",
          backgroundSize: "cover",
        },
        "&>.overlay": {
          background:
            "linear-gradient(135deg, rgba(250,250,250,0.4) 0%,rgba(250,250,250,0.6) 15%, rgba(109,138,80,0.85) 100%)",
          scale: "2",
        },
        "h1, h2, h3, h4, h5, h6, p, span, li": {
          color: theme.colors.main.white,
        },
      },
    },
  },
  pricingCardBgImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    backgroundImage: `url(${backgroundImage})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    transition: "background-size 0.2s linear",
    "@media (max-width: 500px)": {
      backgroundSize: "cover",
    },
  },
  pricingCardOverlay: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    background:
      "linear-gradient(135deg, rgba(250,250,250,0.9) 0%, rgba(250,250,250,0.9) 100%)",
    transition: "background 0.2s linear",
  },
  pricingCardContent: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  cardContentTags: {
    width: "80%",
    margin: "16px 0",
  },
  tagTitle: {
    textAlign: "center",
    fontWeight: 600,
  },
  cardTitle: {
    fontSize: "1.5rem",
    letterSpacing: "2px",
    fontWeight: 900,
  },
});

const GamePricingCard = ({ subTitle, title, tags, backgroundImage, price }) => {
  const theme = useTheme();
  const STYLES = generateStyles(backgroundImage, theme);
  return (
    <Box as="article" sx={STYLES.gamePricingCardContainer}>
      <Box sx={STYLES.pricingCardBgImage} className="backgroundImage"></Box>
      <Box className="overlay" sx={STYLES.pricingCardOverlay}></Box>
      <Box sx={STYLES.pricingCardContent}>
        <Heading size={"xs"}>{subTitle}</Heading>
        <ArmyHeading sx={STYLES.cardTitle} size={"lg"}>
          {title}
        </ArmyHeading>
        <UnorderedList sx={STYLES.cardContentTags}>
          {tags?.length > 0 &&
            tags.map((tag) => (
              <ListItem key={tag.name} sx={STYLES.tagTitle}>
                {tag.name}
              </ListItem>
            ))}
        </UnorderedList>
        <Text>price</Text>
        <Heading>{price} MKD</Heading>
      </Box>
    </Box>
  );
};

GamePricingCard.propTypes = {
  subTitle: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
  backgroundImage: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default GamePricingCard;
