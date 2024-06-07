import Section from "../common/Section/Section";
import { Heading, Text } from "@chakra-ui/react";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";

const generateStyles = () => ({
  aboutUsHeading: {
    color: "main.logoGrey",
    "@media (max-width: 425px)": {
      fontSize: "25px",
      marginBottom: "18px",
    },
  },
  aboutUsDescription: {
    "@media (max-width: 425px)": {
      fontSize: "12px",
    },
  },
  bvsqInTitle: {
    marginBottom: "32px",
    fontSize: "2.5rem",
    color: "main.armyGreen",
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
});

const AboutUs = () => {
  const STYLES = generateStyles();
  return (
    <Section
      id="about"
      background={
        "linear-gradient(0deg, rgba(190,190,190,1) 0%, rgba(210, 210, 210, 1) 30%, rgba(210, 210, 210, 1) 100%)"
      }
    >
      <ThemeContainer>
        <Heading sx={STYLES.aboutUsHeading}>
          Welcome to
          <br />
        </Heading>
        <ArmyHeading sx={STYLES.bvsqInTitle}>BLACK VIPERS SQUAD</ArmyHeading>
        <Text sx={STYLES.aboutUsDescription}>
          Established in 2018, Black Vipers Squad is an AirSoft club/team where
          skills meet strategy. With 11 dedicated members, our mission is to
          introduce more people to the exhilarating sport of AirSoft, showcasing
          the unique blend of skills and strategic thinking it entails.
          <br />
          <br />
          From importing top-quality gear and equipment to organizing thrilling
          games and events, we are committed to providing an immersive
          experience for our members and enthusiasts alike. Additionally, we
          offer special services such as stunts and tactical scenes for movies,
          TV shows, and music videos, adding an extra level of excitement to our
          repertoire.
          <br />
          <br />
          Beyond the battlefield, Black Vipers Squad takes pride in our social
          responsibility. We actively engage in humanitarian events,
          fundraisers, and contribute to noble causes, aiming to make a positive
          impact in our community.
          <br />
          <br />
          Sportsmanship, brotherhood, teamwork, loyalty are the values that
          define us. Our tight-knit brotherhood fosters camaraderie, ensuring a
          supportive environment for all members.
          <br />
          <br />
          Join us as we embrace the synergy of skills and strategy in AirSoft.
          Whether you&apos;re a seasoned enthusiast or new to the sport, Black
          Vipers Squad welcomes you to experience the thrill, discipline, and
          unity that AirSoft offers.
          <br />
          <br />
          Ready to witness the intersection of skills and strategy? Contact us
          today and embark on an unforgettable journey with Black Vipers Squad!
          <br />
          <br />
        </Text>
      </ThemeContainer>
    </Section>
  );
};

export default AboutUs;
