import { useContext } from "react";
import {
  Flex,
  Box,
  Text,
  Icon,
  FormControl,
  IconButton,
  HStack,
  Badge,
  Input,
  Button,
  useNumberInput,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { TrashCanIcon } from "../../../utils/icons";
import { Context } from "../../../context/GlobalContext";
import PropTypes from "prop-types";

const STYLES = {
  cartItem: {
    justify: "space-between",
    alignItems: "center",
    borderBottom: "1px solid grey",
    flexDirection: "column",
    width: "100%",
    paddingY: "0.5rem",
    "@media(min-width: 769px)": {
      flexDirection: "row",
    },
    "& a:hover": {
      textDecoration: "underline",
    },
    "& a:has(img)": {
      transition: "boxShadow ease 0.3s",
      "&:hover": {
        boxShadow: "0 20px 70px rgba(0,0,0,.17)",
      },
    },
    "& div[role='button']": {
      backgroundColor: "main.armyGreen",
      "&:hover": {
        backgroundColor: "main.armyGreenLight",
      },
    },
    "& button:has(svg)": {
      "&:hover": {
        backgroundColor: "main.lightGrey",
      },
    },
  },
  mainWrapper: {
    width: "100%",
    "@media(min-width: 992px)": {
      width: "80%",
    },
  },
  rightWrapper: {
    width: "100%",
    flexDirection: "column",
    "@media(min-width: 500px)": {
      flexDirection: "row",
      justifyContent: "space-between",
      "& p": {
        marginRight: "1rem",
      },
    },
    "@media(min-width: 769px)": {
      width: "95%",
      justifyContent: "space-between",
      paddingLeft: "1.5rem",
    },
    "@media(min-width: 900px)": {
      width: "75%",
    },
    "@media(min-width: 1030px)": {
      width: "65%",
    },
  },
  inputWrapper: {
    width: "150px",
    marginBottom: "1rem",
    "& input": {
      textAlign: "center",
    },
    "& button": {
      backgroundColor: "white",
      border: "1px solid rgb(143, 182, 108)",
    },
    "@media(min-width: 769px)": {
      marginBottom: "0",
    },
  },
  priceWrapper: {
    width: "100%",
    marginBottom: "1rem",
    textAlign: "end",
    "& p": {
      textAlign: "end",
      marginRight: "none",
    },
    "& button": {
      backgroundColor: "main.lightGrey",
      "&:hover": {
        backgroundColor: "main.darkGrey",
      },
    },
    "& > div": {
      justifyContent: "space-between",
    },
    "@media(min-width: 500px)": {
      width: "fit-content",
      "& > div": {
        justifyContent: "flex-end",
        marginLeft: "auto",
      },
    },
    "@media(min-width: 769px)": {
      marginBottom: "0",
    },
  },
  cartItemsBadge: {
    backgroundColor: "main.logoGrey",
    color: "white",
    borderRadius: "50%",
    width: "1.1rem",
    height: "1.1rem",
    verticalAlign: "middle",
    position: "absolute",
    top: "-5px",
    left: "0px",
    textAlign: "center",
    zIndex: 1001,
    "& span": {
      verticalAlign: "middle",
      textAlign: "center",
    },
  },

  imageAndNameContainer: {
    "@media(max-width: 769px)": {
      flexDirection: "column",
      "& a:last-of-type": {
        margin: "24px 0",
      },
    },
  },
};

//rule out Componemt. CartItemCard move to Shared Folder
const CartItemCard = ({ product, setSelectedCartItem, onOpen, isCheckout }) => {
  const { handleUpdateProductQuantity } = useContext(Context);
  const PRODUCT_DETAILS_ROUTE = `/shop/${product.id}`;
  const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
      step: 1,
      defaultValue: product.quantity,
      min: 1,
      max: 10,
    });

  const inc = getIncrementButtonProps();
  const dec = getDecrementButtonProps();
  const input = getInputProps();

  const handleSelectCartItem = () => {
    setSelectedCartItem(product);
    onOpen();
  };

  return (
    <Flex sx={STYLES.cartItem}>
      <Box sx={STYLES.mainWrapper}>
        <Flex
          alignItems="center"
          paddingY={isCheckout ? "0" : "4"}
          position={"relative"}
          sx={STYLES.imageAndNameContainer}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              marginLeft: "1rem",
              borderRadius: "4px",
              position: "relative",
              inset: 0,
              overflow: "hidden",
              aspectRatio: "16/9",
              "& img": {
                borderRadius: "4px",
                objectFit: "cover",
                verticalAlign: "middle",
                width: "100%",
              },
            }}
            as={isCheckout ? Box : Link}
            to={PRODUCT_DETAILS_ROUTE}
          >
            <img
              src={`https://bvsq.mk/cdn/${
                product.thumbnail ? product.thumbnail : product?.images[0]
              }`}
              alt="Product image"
            />
          </Box>
          {isCheckout && (
            <Badge sx={STYLES.cartItemsBadge}>{product.quantity}</Badge>
          )}
          <Text
            marginLeft="2rem"
            color="main.logoGrey"
            fontWeight="bold"
            as={isCheckout ? Box : Link}
            to={PRODUCT_DETAILS_ROUTE}
          >
            {product.name}
          </Text>
        </Flex>
      </Box>
      <Flex sx={STYLES.rightWrapper} spacing={2}>
        {!isCheckout && (
          <Box sx={STYLES.inputWrapper}>
            <FormControl
              onChange={() =>
                handleUpdateProductQuantity(product, +input.value)
              }
            >
              <HStack>
                <Button
                  {...dec}
                  onClick={() =>
                    handleUpdateProductQuantity(product, +input.value)
                  }
                >
                  -
                </Button>
                <Input
                  {...input}
                  aria-label="Product Quantity:"
                  onKeyUp={() =>
                    handleUpdateProductQuantity(product, +input.value)
                  }
                />
                <Button
                  {...inc}
                  onClick={() =>
                    handleUpdateProductQuantity(product, +input.value)
                  }
                >
                  +
                </Button>
              </HStack>
            </FormControl>
          </Box>
        )}
        <Box sx={STYLES.priceWrapper} ml={isCheckout && "auto"}>
          <Flex alignItems="center" w="100%">
            <Text color="main.logoGrey" fontWeight="bold">
              {product.quantity * product.price} MKD
            </Text>
            {!isCheckout && (
              <IconButton
                onClick={handleSelectCartItem}
                sx={{
                  fontSize: "0.75rem",
                  backgroundColor: "white !important",
                  border: "1px solid darkGrey",
                  "&:hover": {
                    backgroundColor: "main.lightGrey !important",
                  },
                }}
              >
                <Icon as={TrashCanIcon} />
              </IconButton>
            )}
          </Flex>
        </Box>
      </Flex>
    </Flex>
  );
};

export default CartItemCard;

CartItemCard.propTypes = {
  YTchannel: PropTypes.object,
  product: PropTypes.object,
  setSelectedCartItem: PropTypes.func,
  onOpen: PropTypes.func,
  isCheckout: PropTypes.bool,
};
