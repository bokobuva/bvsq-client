import { useContext, useRef } from "react";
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
import { Context } from "../../../context/GlobalContext";

const ConfirmRemoveFromCartAlert = ({
  selectedCartItem,
  setSelectedCartItem,
  isOpen,
  onClose,
}) => {
  const { handleRemoveFromCart } = useContext(Context);
  const cancelRef = useRef();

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
      leastDestructiveRef={cancelRef}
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
                width={105}
                height={105}
                src={`https://bvsq.mk/cdn/${selectedCartItem?.thumbnail}`}
                alt="Product image"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Text marginLeft="2rem">
              {`Are you sure you want to remove "${selectedCartItem?.name}" from your cart?`}
            </Text>
          </Flex>
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={cancelRemoveItem}>
            Cancel
          </Button>
          <Button colorScheme="red" ml={3} onClick={removeItem}>
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

ConfirmRemoveFromCartAlert.propTypes = {
  selectedCartItem: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    // Add other relevant prop types for your product
  }),
  setSelectedCartItem: PropTypes.func.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ConfirmRemoveFromCartAlert;
