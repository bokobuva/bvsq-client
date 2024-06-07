import { useState, useEffect } from "react";
import Section from "../common/Section/Section";
import {
  Heading,
  useTheme,
  SimpleGrid,
  Box,
  useBreakpointValue,
  useMediaQuery,
  useDisclosure,
} from "@chakra-ui/react";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import ShopCard from "../common/ShopCard/ShopCard";
import { Link } from "react-router-dom";
import DefaultButton from "../common/DefaultButton/DefaultButton";
import Ak47 from "../common/SVGS/AK47";
import ConfirmAddToCartModal from "../common/ConfirmAddToCartModal/ConfirmAddToCartModal";
import PropTypes from "prop-types";

const generateStyles = (theme) => ({
  container: {
    position: "relative",
    "&> .ak47_svg": {
      width: "20%",
      position: "absolute",
      top: 0,
      left: "-5px",
    },
  },
  preTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  title: {
    maxWidth: "500px",
    margin: "16px auto 8px auto",
    fontSize: 42,
    lineHeight: "46px",
    color: theme.colors.main.armyGreen,
    textAlign: "center",
    "@media(max-width: 768px)": {
      maxWidth: "325px",
      margin: "8px auto",
      fontSize: 34,
      lineHeight: "36px",
    },
    "@media(max-width: 425px)": {
      fontSize: 32,
      lineHeight: "32px",
    },
  },
  subTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    marginBottom: "48px",
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },
  link: {
    display: "block",
    width: "fit-content",
    margin: "0 auto",
    paddingTop: "1rem",
  },
  wrapperBox: {
    width: "fit-content",
    margin: "0 auto",
    "@media(min-width: 550px) and (max-width: 649px)": {
      width: "90%",
    },
    "@media(min-width: 650px) and (max-width: 700px)": {
      width: "85%",
    },
    "@media(min-width: 701px) and (max-width: 767px)": {
      width: "80%",
    },
    "@media(min-width: 768px) and (max-width: 849px)": {
      width: "90%",
    },
    "@media(min-width: 850px) and (max-width: 1029px)": {
      width: "85%",
    },
    "@media(min-width: 1030px)": {
      width: "80%",
    },
    "@media(min-width: 1280px)": {
      width: "100%",
    },
  },
});

export default function ShopSection({ products }) {
  const theme = useTheme();
  const STYLES = generateStyles(theme);
  const [shopCardsDisplayArr, setShopCardsDisplayArr] = useState([]);
  const isSm = useBreakpointValue({ base: true, sm: true, md: false });
  const isTablet = useBreakpointValue({ base: false, md: true, lg: false });
  const isPc = useBreakpointValue({ base: false, lg: true });
  const [isLarger] = useMediaQuery("(min-width: 400px)");
  const { isOpen, onOpen, onClose } = useDisclosure(); // hook for handling modals in chakra ui
  const [selectedProduct, setSelectedProduct] = useState();

  useEffect(() => {
    setShopCardsDisplayArr(products?.slice(0, isPc ? 12 : isTablet ? 9 : 6));
  }, [isSm, isTablet, isPc, products]);

  return (
    <Section as="section" id="shop" sx={STYLES.container}>
      <Ak47 />
      <ThemeContainer>
        <Box sx={STYLES.wrapperBox}>
          <Heading sx={STYLES.preTitle}>check out our</Heading>
          <ArmyHeading sx={STYLES.title}>Shop</ArmyHeading>
          <Heading sx={STYLES.subTitle}>
            and find yourself a new piece of equipment
          </Heading>
          <SimpleGrid
            columns={{ base: isLarger ? 2 : 1, sm: 2, md: 3, lg: 3, xl: 4 }}
            spacing={4}
          >
            {shopCardsDisplayArr?.map((item, index) => (
              <ShopCard
                key={index}
                product={item}
                onOpen={onOpen}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </SimpleGrid>
          <Box as={Link} to="/shop" sx={STYLES.link}>
            <DefaultButton bg="main.armyGreen">Check for more..</DefaultButton>
          </Box>
        </Box>
        {selectedProduct && (
          <ConfirmAddToCartModal
            product={selectedProduct}
            isOpen={isOpen}
            onClose={() => {
              onClose(), setSelectedProduct();
            }}
            fromShop
          />
        )}
      </ThemeContainer>
    </Section>
  );
}

ShopSection.propTypes = {
  products: PropTypes.array,
};
