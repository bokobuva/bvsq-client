import { useContext } from "react";
import {
  FormControl,
  Box,
  Input,
  HStack,
  useNumberInput,
  Button,
  Icon,
  Flex,
} from "@chakra-ui/react";
import { Context } from "../../../context/GlobalContext";
import { ShoppingCartIcon } from "../../../utils/icons";
import PropTypes from "prop-types";

const ProductPurchaseForm = ({
  product,
  setProductQuantity,
  queryData,
  onOpen,
}) => {
  const STYLES = {
    stackWrapper: {
      width: "100%",
      flexDirection: "column",
      "@media(min-width: 350px)": {
        flexDirection: "row",
        justifyContent: "space-between",
      },
      "@media(min-width: 400px)": {
        flexDirection: "row",
        justifyContent: "flex-start",
      },
      "@media(min-width: 850px)": {
        flexDirection: "column",
        justifyContent: "flex-start",
      },
      "@media(min-width: 900px)": {
        flexDirection: "row",
        justifyContent: "flex-start",
      },
    },
    inputWrapper: {
      width: "150px",
      marginBottom: "1rem",
      "& input": {
        textAlign: "center",
      },
      "media(min-width: 350px)": {
        marginBottom: "none",
      },
    },
    incrementBtnStyles: {
      "& div:has(svg):hover": {
        backgroundColor: "main.armyGreenLight",
      },
    },
    addBtnStyles: {
      "& button": {
        width: "100%",
        "&:hover": {
          backgroundColor: "main.armyGreenLight",
        },
        "@media(min-width: 350px)": {
          "& svg": {
            display: "none",
          },
        },
        "@media(min-width: 380px)": {
          "& svg": {
            display: "inline",
          },
        },
      },
      "@media(min-width: 400px)": {
        marginLeft: "3rem",
      },
      "@media(min-width: 550px)": {
        width: "250px",
      },
      "@media(min-width: 850px)": {
        marginLeft: 0,
      },
      "@media(min-width: 900px)": {
        width: "fit-content",
        marginLeft: "3rem",
      },
      "@media(min-width: 1050px)": {
        width: "200px",
      },
      "@media(min-width: 1100px)": {
        width: "250px",
      },
    },
  };
  const { handleAddToCart, cartItems, handleUpdateProductQuantity } =
    useContext(Context);
  const productFromCartItems = cartItems?.find(
    (product) => product.id == queryData
  );

  const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
      step: 1,
      defaultValue: productFromCartItems?.quantity ?? 1,
      min: 1,
      max: 10,
      name: "productQuantity",
    });

  const inc = getIncrementButtonProps();
  const dec = getDecrementButtonProps();
  const input = getInputProps();

  const addProductToCart = (value) => {
    //the method checks if the product has already been added in the cartItems or not, and handles the displayed product accordingly.
    productFromCartItems
      ? handleUpdateProductQuantity(productFromCartItems, value)
      : handleAddToCart(product, value);
  };

  return (
    <Box textAlign="center" width="100%">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setProductQuantity(e.target.productQuantity.value);
          addProductToCart(e.target.productQuantity.value);
          onOpen();
        }}
      >
        <Flex sx={STYLES.stackWrapper}>
          <Box sx={STYLES.inputWrapper}>
            <FormControl>
              <HStack w="100%">
                <Button {...dec}>-</Button>
                <Input {...input} aria-label="Product Quantity:" />
                <Button {...inc}>+</Button>
              </HStack>
            </FormControl>
          </Box>
          <Box sx={STYLES.addBtnStyles}>
            <Button bg="main.armyGreen" type="submit">
              <Icon as={ShoppingCartIcon} verticalAlign="bottom" />
              Add to cart
            </Button>
          </Box>
        </Flex>
      </form>
    </Box>
  );
};

export default ProductPurchaseForm;

ProductPurchaseForm.propTypes = {
  product: PropTypes.object,
  setProductQuantity: PropTypes.func,
  queryData: PropTypes.string,
  onOpen: PropTypes.func,
};
