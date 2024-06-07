import { Link } from "@chakra-ui/react";
import PropTypes from "prop-types";
import ThemeContainer from "../ThemeContainer/ThemeContainer";

const STYLES = {
  seeMoreContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: "70px",
    a: {
      color: "main.armyGreen",
    },
  },
};

const SeeMoreLink = ({ text, href, ...props }) => {
  return (
    <ThemeContainer sx={STYLES.seeMoreContainer} {...props}>
      <Link to={href}>{text}</Link>
    </ThemeContainer>
  );
};

SeeMoreLink.propTypes = {
  text: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
};

export default SeeMoreLink;
