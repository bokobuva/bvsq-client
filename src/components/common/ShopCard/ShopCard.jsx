import { useContext } from "react";
import {
  Card,
  CardBody,
  CardFooter,
  Button,
  Text,
  Icon,
  HStack,
  Box,
} from "@chakra-ui/react";
import customStyles from "./shop-card.module.css";
import { Link } from "react-router-dom";
import { Context } from "../../../context/GlobalContext";
import { ShoppingCartIcon } from "../../../utils/icons";
import PropTypes from "prop-types";
import { API } from "../../../constants/API";

const STYLES = {
  shopCard: {
    margin: "0 auto",
    width: "80%",
    color: "main.logoGrey",
    boxShadow: "2px 2px 5px 0px rgba(130,128,128, 0.25)",
    transition: "transform 0.25s",
    "& a:has(img)": {
      display: "flex",
      alignItems: "center",
      width: "100%",
      height: "100%",
    },

    "& .chakra-card__footer svg": {
      display: "none",
    },
    "& .chakra-card__header": {
      backgroundColor: "main.lightGrey",
    },

    "& p:hover, & p:focus": {
      textDecoration: "underline",
    },
    "& img": {
      transition: "transform 0.25s",
    },

    "@media(min-width: 400px)": {
      width: "100%",
      "& svg": {
        display: "none",
      },
    },
    "@media(min-width: 450px)": {
      "& svg": {
        display: "inline",
      },
    },
    "@media(min-width: 550px)": {
      "& .chakra-card__footer svg": {
        display: "inline-block",
      },
      "& .chakra-card__header": {
        padding: "2rem 0",
      },
    },
    "@media(min-width: 1280px)": {
      "& .chakra-card__header": {
        padding: "2rem 0",
      },
      "&:hover": {
        boxShadow: "2px 2px 5px 0px rgba(130,128,128, 0.45)",
        transform: "scale(1.02)",
        position: "relative",

        "& img, p, button": {
          cursor: "pointer",
        },
        "& .chakra-card__header": {
          padding: "2rem 0",
          "& article": {
            margin: "auto",
            height: "120px !important",
            width: "120px !important",
            inset: 0,
          },
        },
        "& .chakra-card__body": {
          padding: "0.75rem",
        },
        "& .chakra-card__footer": {
          padding: "0.75rem",
        },
      },
    },
  },
  addToCartBtn: {
    backgroundColor: "white",
    display: "flex",
    alignItems: "center",
    width: "100%",
    marginBottom: "0.5rem",
    "&:hover": {
      backgroundColor: "darkGrey",
    },
  },
  buyNowBtn: {
    "&:hover": {
      backgroundColor: "main.armyGreen",
    },
  },
  buyNowBtnDisabled: {
    "&:hover": {
      backgroundColor: "main.armyGreenLight !important",
      cursor: "not-allowed !important",
    },
  },
  addToCartBtnDisabled: {
    width: "100%",
    marginBottom: "0.5rem",
    "&:hover": {
      cursor: "not-allowed !important",
    },
  },
};

const ShopCard = ({ product, onOpen, setSelectedProduct }) => {
  const { handleAddToCart } = useContext(Context);

  const OUT_OF_STOCK = product.stock <= 0;

  return (
    <Card size="sm" overflow="hidden" variant="outline" sx={STYLES.shopCard}>
      <Box
        sx={{
          padding: 0,
          _hover: {
            "&, & article, & a, & img": {
              cursor: OUT_OF_STOCK ? "initial !important" : "pointer",
            },
          },
        }}
      >
        <article className={customStyles.imageWrapper}>
          <Link
            to={API.createAppPath("product", { PRODUCT_ID: product?.id }, true)}
            style={{ width: "100%" }}
            onClick={(e) => {
              OUT_OF_STOCK && e.preventDefault();
            }}
          >
            <img
              src={`https://bvsq.mk/cdn/${product.thumbnail}`}
              alt={product.name}
              style={{ width: "100%" }}
            />
          </Link>
        </article>
      </Box>
      <CardBody>
        <HStack height="fit-content" marginBottom="1.5rem">
          <Text
            as="span"
            fontSize="1.1rem"
            fontWeight="900"
            color="black"
            width="fit-content"
          >
            {`${product.price} MKD`}
          </Text>
        </HStack>
        <HStack
          height="fit-content"
          sx={{
            "& a": {
              "& hover": {
                cursor: OUT_OF_STOCK ? "initial !important" : "pointer",
              },
            },
          }}
        >
          <Link
            to={API.createAppPath("product", { PRODUCT_ID: product?.id }, true)}
            onClick={(e) => {
              OUT_OF_STOCK && e.preventDefault();
            }}
          >
            <Text as="p" fontWeight="bold" size="sm" height="2.5rem">
              {product.name}
            </Text>
          </Link>
        </HStack>
      </CardBody>
      <CardFooter
        flexDirection="column"
        justify="space-between"
        alignItems="center"
      >
        <Box w="100%">
          <Button
            onClick={() => {
              setSelectedProduct(product);
              handleAddToCart(product);
              onOpen();
            }}
            variant="outline"
            width="fit-content"
            display="inline-block"
            ml="auto"
            isDisabled={OUT_OF_STOCK}
            sx={
              OUT_OF_STOCK ? STYLES.addToCartBtnDisabled : STYLES.addToCartBtn
            }
          >
            <Icon as={ShoppingCartIcon} verticalAlign="bottom" />
            Add to cart
          </Button>
        </Box>
        <Link to={API.createAppPath("cart")} style={{ width: "100%" }}>
          <Button
            bg="main.armyGreenLight"
            onClick={() => handleAddToCart(product)}
            w="100%"
            py="2"
            sx={OUT_OF_STOCK ? STYLES.buyNowBtnDisabled : STYLES.buyNowBtn}
            isDisabled={OUT_OF_STOCK}
          >
            Buy now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ShopCard;

ShopCard.propTypes = {
  product: PropTypes.object,
  onOpen: PropTypes.func,
  setSelectedProduct: PropTypes.func,
};
