import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import GamePricingCard from "../common/GamePricingCard/GamePricingCard";
import item1 from "../../assets/homepage/pricing/pricingItem1.jpg";
import item2 from "../../assets/homepage/pricing/pricingItem2.jpg";
import item3 from "../../assets/homepage/pricing/pricingItem3.jpg";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import { Box, Heading, useTheme } from "@chakra-ui/react";
import Target from "../common/SVGS/Target";
import Optic from "../common/SVGS/Optic";
import PropTypes from "prop-types";

const generateStyles = (theme) => ({
  container: {
    overflow: "hidden",
    "&>svg": {
      width: "20%",
      aspectRatio: "1/1",
      position: "absolute",
    },
    "&>.optic_svg": {
      top: "0",
      right: "0",
      translate: "35% -35%",
    },
    "&>.target_svg": {
      width: "20%",
      aspectRatio: "1/1",
      position: "absolute",
      bottom: "0",
      left: "0",
      translate: "-35% 35%",
    },
  },
  pricingPreTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.armyGreen,
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  pricingTitle: {
    maxWidth: "500px",
    margin: "14px auto 32px auto",
    fontSize: 42,
    lineHeight: "46px",
    color: theme.colors.main.armyGreenDark,
    textAlign: "center",
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      margin: "16px auto 38px auto",
      fontSize: 34,
      lineHeight: "40px",
    },
    "@media (max-width: 425px)": {
      fontSize: 26,
      lineHeight: "32px",
    },
  },
  pricingContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    "@media (max-width: 768px)": {
      flexDirection: "column",
    },
  },
});

const Pricing = ({ pricingData }) => {
  const itemBackgrounds = [item1, item2, item3];
  const theme = useTheme();
  const STYLES = generateStyles(theme);

  return (
    <Section id="pricing" sx={STYLES.container}>
      <Target />
      <Optic />
      <ThemeContainer>
        <Box>
          <Heading sx={STYLES.pricingPreTitle}>Ready for Action?</Heading>
          <ArmyHeading sx={STYLES.pricingTitle}>
            Join Us and Rent Your AirSoft Package Today!
          </ArmyHeading>
        </Box>
        <Box sx={STYLES.pricingContainer}>
          {pricingData?.length > 0 &&
            pricingData.map((item, index) => (
              <GamePricingCard
                key={item.id}
                backgroundImage={
                  itemBackgrounds[index % itemBackgrounds.length]
                }
                subTitle={item.type}
                title={item.header}
                tags={item.tags}
                price={item.price}
              />
            ))}
        </Box>
      </ThemeContainer>
    </Section>
  );
};

Pricing.propTypes = {
  pricingData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      type: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      tags: PropTypes.arrayOf(
        PropTypes.shape({
          name: PropTypes.string.isRequired,
        })
      ).isRequired,
      price: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default Pricing;
