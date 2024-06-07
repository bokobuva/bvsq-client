import { useContext, useState } from "react";
import { Flex, Box, Heading, useDisclosure, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { Context } from "../../context/GlobalContext";
import CartItemCard from "../common/CartItemCard/CartItemCard";
import ConfirmRemoveFromCartAlert from "../common/RemoveFromCartConfirmation/ConfirmRemoveFromCartAlert";
import ShopCheckout from "../common/ShopCheckout/ShopCheckout";
import DefaultButton from "../common/DefaultButton/DefaultButton";
import { API } from "../../constants/API";

const generateStyles = () => ({
  mainWrapper: {
    flexDirection: "column",
  },
  cartItemWrapper: {
    width: "100%",
    marginBottom: "2rem",
    "& > div": {
      "&:first-of-type": {
        borderTop: "1px solid grey",
      },
    },
  },
  checkoutWrapperStyles: {
    backgroundColor: "main.lightGrey",
    padding: "2rem",
    height: "fit-content",
    width: "100%",
    margin: "0 0 0 auto",
    "@media(min-width: 435px)": {
      width: "80%",
    },
    "@media(min-width: 550px)": {
      width: "65%",
    },
    "@media(min-width: 600px)": {
      width: "60%",
    },
    "@media(min-width: 769px)": {
      width: "40%",
    },
    "@media(min-width: 900px)": {
      width: "35%",
    },
  },
});

const ShoppingCartPage = () => {
  const { cartItems } = useContext(Context);
  const [selectedCartItem, setSelectedCartItem] = useState(null);
  const STYLES = generateStyles();
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Section>
      <ThemeContainer>
        <Heading as="h1" marginBottom="2.5rem">
          Your Cart
        </Heading>
        {isOpen && (
          <ConfirmRemoveFromCartAlert
            isOpen={isOpen}
            onClose={onClose}
            selectedCartItem={selectedCartItem}
            setSelectedCartItem={setSelectedCartItem}
          />
        )}
        <Flex spacing={8} sx={STYLES.mainWrapper}>
          <Box sx={STYLES.cartItemWrapper}>
            {cartItems.map((item, index) => (
              <CartItemCard
                key={index}
                product={item}
                setSelectedCartItem={setSelectedCartItem}
                onOpen={onOpen}
              />
            ))}
          </Box>
          <Box sx={STYLES.checkoutWrapperStyles}>
            <ShopCheckout />
            <Text as="p" textAlign="center" my="0.5rem" fontSize="0.75rem">
              OR
            </Text>
            <DefaultButton
              as={Link}
              to={API.createAppPath("shop")}
              variant="outline"
              borderColor="main.armyGreen"
              w="100%"
              color="main.logoGrey"
            >
              Continue Shopping
            </DefaultButton>
          </Box>
        </Flex>
      </ThemeContainer>
    </Section>
  );
};

ShoppingCartPage.propTypes = {
  cartItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
      // Add other relevant prop types for your product
    })
  ),
};

export default ShoppingCartPage;
