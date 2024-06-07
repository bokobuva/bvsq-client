import { useEffect, useState } from "react";
import {
  Heading,
  SimpleGrid,
  useMediaQuery,
  Box,
  useDisclosure,
  useTheme,
  Flex,
} from "@chakra-ui/react";
import ShopCard from "../common/ShopCard/ShopCard";
import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import ConfirmAddToCartModal from "../common/ConfirmAddToCartModal/ConfirmAddToCartModal";
import ShopPageFiltersByCategory from "../common/ShopPageFilters/ShopPageFiltersByCategory";
import ShopPageFiltersByRelevance from "../common/ShopPageFilters/ShopPageFiltersByRelevance";
import { API } from "../../constants/API";

const generateStyles = (theme) => ({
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
  // Other styles...
});

const Shop = () => {
  const theme = useTheme();
  const STYLES = generateStyles(theme);
  const [isLarger] = useMediaQuery("(min-width: 400px)");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedProduct, setSelectedProduct] = useState();
  const [displayedProducts, setDisplayedProducts] = useState([]);

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "allProducts"))
      .then((response) => setDisplayedProducts(response.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <Section>
      <ThemeContainer>
        <Box sx={STYLES.wrapperBox}>
          <Box sx={STYLES.wrapperBox}>
            <ArmyHeading sx={STYLES.title}>BVSQ Shop</ArmyHeading>
            <Heading sx={STYLES.subTitle}>
              Choose your gear and honor the game
            </Heading>
            <Flex
              justifyContent="space-between"
              margin="2rem 0 5rem 0"
              borderTop="1px solid gray"
              borderBottom="1px solid gray"
            >
              <Box w="25%">
                <ShopPageFiltersByCategory
                  categories={displayedProducts}
                  products={displayedProducts}
                  setDisplayedProducts={setDisplayedProducts}
                />
              </Box>
              <Box w="35%" h="100%" px="1rem 0">
                <ShopPageFiltersByRelevance
                  categories={displayedProducts}
                  products={displayedProducts}
                  setDisplayedProducts={setDisplayedProducts}
                  displayedProducts={displayedProducts}
                />
              </Box>
            </Flex>
            <SimpleGrid
              columns={{ base: isLarger ? 2 : 1, sm: 2, md: 3, lg: 3, xl: 4 }}
              spacing={4}
            >
              {displayedProducts?.map((item, index) => (
                <ShopCard
                  key={index}
                  product={item}
                  onOpen={onOpen}
                  setSelectedProduct={setSelectedProduct}
                />
              ))}
            </SimpleGrid>
            {selectedProduct && (
              <ConfirmAddToCartModal
                product={selectedProduct}
                isOpen={isOpen}
                onClose={() => {
                  onClose();
                  setSelectedProduct();
                }}
                fromShop
              />
            )}
          </Box>
          ;
        </Box>
      </ThemeContainer>
    </Section>
  );
};

export default Shop;
