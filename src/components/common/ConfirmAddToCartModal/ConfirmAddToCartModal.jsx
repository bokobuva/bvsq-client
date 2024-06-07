import { useContext } from "react";
import {
  Flex,
  Box,
  Text,
  Modal,
  ModalOverlay,
  ModalBody,
  ModalContent,
  ModalFooter,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { Context } from "../../../context/GlobalContext";
import { API } from "../../../constants/API";
import PropTypes from "prop-types";

const ConfirmAddToCartModal = ({
  product,
  productQuantity,
  isOpen,
  onClose,
}) => {
  const STYLES = {
    btnStyles: {
      backgroundColor: "main.armyGreen",
      "&:hover": {
        backgroundColor: "main.armyGreenLight",
      },
    },
  };

  const { cartItems } = useContext(Context);
  const productInCartItems = cartItems.find((item) => item.id === product.id);
  return (
    <Modal
      closeOnOverlayClick={false}
      isCentered
      size="xl"
      motionPreset="slideInBottom"
      isOpen={isOpen}
      onClose={onClose}
    >
      <ModalOverlay />
      <ModalContent>
        <ModalBody>
          <Flex alignItems="center">
            <Box
              display="flex"
              alignItems="center"
              paddingX="3"
              sx={{
                img: {
                  maxWidth: "100px",
                },
              }}
            >
              <img
                src={`https://bvsq.mk/cdn/${product.thumbnail}`}
                alt="Product image"
              />
            </Box>
            <Text marginLeft="2rem">
              {productQuantity
                ? `${productQuantity} units of "${product.name}" are added to your cart.`
                : !productQuantity && productInCartItems.quantity > 1
                ? `There are ${productInCartItems.quantity} units of "${product.name}" in your cart`
                : `"${product.name}" has been added to your cart`}
            </Text>
          </Flex>
        </ModalBody>
        <ModalFooter>
          <Button sx={STYLES.btnStyles} onClick={onClose} mr="2">
            Continue Shopping
          </Button>
          <Button
            sx={STYLES.btnStyles}
            as={Link}
            to={API.createAppPath("cart")}
            onClick={onClose}
          >
            View Cart
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ConfirmAddToCartModal;

ConfirmAddToCartModal.propTypes = {
  product: PropTypes.object,
  productQuantity: PropTypes.number,
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};
