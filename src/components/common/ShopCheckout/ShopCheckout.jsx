import { useContext } from "react";
import { Flex, Box, VStack } from "@chakra-ui/react";
import { Context } from "../../../context/GlobalContext";
import DefaultButton from "../DefaultButton/DefaultButton";
import { Link } from "react-router-dom";
import { API } from "../../../constants/API";

const STYLES = {
  btnWrapperStyles: {
    width: "100%",
    "& section": {
      width: "100%",
      backgroundColor: "main.armyGreen",
      "&:hover": {
        backgroundColor: "main.armyGreenLight",
      },
    },
  },
};

const ShopCheckout = () => {
  const { totalPrice } = useContext(Context);

  return (
    <VStack>
      <Flex width="100%">
        <Box width="50%" color="main.logoGrey" fontWeight="bold">
          Total
        </Box>
        <Box
          width="50%"
          textAlign="end"
          color="main.logoGrey"
          fontWeight="bold"
        >
          {totalPrice} MKD
        </Box>
      </Flex>
      <Box
        as={Link}
        to={API.createAppPath("checkout")}
        sx={STYLES.btnWrapperStyles}
        disabled={totalPrice <= 0}
      >
        <DefaultButton bg="main.armyGreen" w="100%">
          Proceed to Checkout
        </DefaultButton>
      </Box>
    </VStack>
  );
};

export default ShopCheckout;
