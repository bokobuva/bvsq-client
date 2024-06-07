import { Heading, Box, Flex, Text } from "@chakra-ui/react";
import ContactForm from "../ContactForm/ContactForm";
import ContactDetails from "../ContactDetails/ContactDetails";
import ArmyHeading from "../ArmyHeading/ArmyHeading";
import Section from "../Section/Section";
import ThemeContainer from "../ThemeContainer/ThemeContainer";
import PropTypes from "prop-types";

const STYLES = {
  footer: {
    position: "relative",
  },
  overlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "100%",
    height: "100%",
    translate: "-50% -50%",
    zIndex: 9,
    backgroundColor: "main.darkGrey",
    opacity: "0.75",
  },
  contentContainer: {
    position: "relative",
    zIndex: 10,
  },
  mainContainer: {
    paddingBottom: "48px",
    "@media (max-width: 768px)": {
      display: "flex",
      flexDirection: "column-reverse",
    },
  },
  h5Header: {
    fontSize: "18px",
    fontWeight: 500,
  },
  title: {
    maxWidth: "500px",
    margin: "0px auto 68px auto",
    lineHeight: "44px",
    fontSize: 42,
    color: "main.armyGreen",
    textAlign: "center",
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      margin: "16px auto 6px auto",
      fontSize: 34,
      lineHeight: "40px",
    },
    "@media (max-width: 425px)": {
      fontSize: 26,
      lineHeight: "32px",
    },
  },
};

const Footer = ({ className }) => {
  return (
    <Section
      as="footer"
      background="main.darkGrey"
      color="white"
      direction="column"
      justifyContent="center"
      className={className}
      sx={STYLES.footer}
      id="contact"
    >
      <Box as="div" className="overlay" sx={STYLES.overlay} />
      <ThemeContainer sx={STYLES.contentContainer}>
        <ArmyHeading
          sx={STYLES.title}
          as="h2"
          color="white"
          size="xl"
          textTransform="uppercase"
          textAlign="center"
        >
          Contact
        </ArmyHeading>
        <Flex sx={STYLES.mainContainer}>
          <Box w="100%">
            <Heading as="h5" sx={STYLES.h5Header}>
              Find us:
            </Heading>
            <ContactDetails />
          </Box>
          <Box w="100%" sx={STYLES.contactForm}>
            <Heading as="h5" sx={STYLES.h5Header}>
              Message us:
            </Heading>
            <ContactForm />
          </Box>
        </Flex>
        <article>
          <Text textAlign="center">
            &copy; Copyright 2023 | Black Vipers Squad
          </Text>
        </article>
      </ThemeContainer>
    </Section>
  );
};

export default Footer;

Footer.propTypes = {
  className: PropTypes.string,
};
