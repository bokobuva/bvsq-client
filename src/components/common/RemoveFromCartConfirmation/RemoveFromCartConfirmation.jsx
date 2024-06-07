import { useContext } from "react";
import PropTypes from "prop-types";
import {
  Flex,
  Box,
  Text,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  Button,
} from "@chakra-ui/react";
import { Context } from "@/context/Context";

const RemoveFromConfirmationCart = ({
  selectedCartItem,
  setSelectedCartItem,
  isOpen,
  onClose,
}) => {
  const { handleRemoveFromCart } = useContext(Context);

  const removeItem = () => {
    handleRemoveFromCart(selectedCartItem);
    setSelectedCartItem(null);
    onClose();
  };

  const cancelRemoveItem = () => {
    setSelectedCartItem(null);
    onClose();
  };

  return (
    <AlertDialog
      motionPreset="slideInBottom"
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <AlertDialogOverlay />
      <AlertDialogContent>
        <AlertDialogHeader>Remove Product from Cart</AlertDialogHeader>
        <AlertDialogBody>
          <Flex alignItems="center">
            <Box
              width="110px"
              height="110px"
              display="flex"
              alignItems="center"
              paddingX="3"
            >
              <img
                width="100"
                height="100"
                src={selectedCartItem?.imgSrc}
                alt="Product image"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Text marginLeft="2rem">
              {`Are you sure you want to remove "${selectedCartItem?.title}" from your cart?`}
            </Text>
          </Flex>
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button onClick={cancelRemoveItem}>Cancel</Button>
          <Button colorScheme="red" ml={3} onClick={removeItem}>
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

RemoveFromConfirmationCart.propTypes = {
  selectedCartItem: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    imgSrc: PropTypes.string.isRequired,
  }),
  setSelectedCartItem: PropTypes.func.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default RemoveFromConfirmationCart;
