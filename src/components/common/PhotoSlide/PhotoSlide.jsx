import {
  Modal,
  ModalOverlay,
  ModalCloseButton,
  ModalContent,
  useDisclosure,
  Box,
} from "@chakra-ui/react";
import PropTypes from "prop-types";

const generateStyles = () => ({
  photoSlideContainer: {
    width: "100%",
    aspectRatio: "16/9",
    overflow: "hidden",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    aspectRatio: "1/1",
    overflow: "hidden",
    position: "relative",
  },
  image: {
    height: "100%",
    position: "absolute",
    inset: "50%!important",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
  },
  modalImageContainer: {
    width: "100%",
    aspectRatio: "1/1",
    position: "relative",
    height: "max-content",
    maxWidth: "65dvw",
    maxHeight: "75dvh",
  },
  modalImage: {
    objectFit: "contain",
  },
  modal: {
    position: "absolute",
    maxWidth: "65dvw",
    width: "90%",
    height: "90%",
    maxHeight: "75dvh",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    margin: 0,
    display: "flex",
    alignItems: "center",
    backgroundColor: "transparent",
    boxShadow: "none",
    "@media (max-width: 768px)": {
      maxWidth: "90dvw",
    },
  },
  closeButton: {
    width: "20px",
    height: "20px",
    position: "absolute",
    top: "-30px !important",
    right: "-10px !important",
    zIndex: 999,
    transition: "none!important",
    animation: "none!important",
    backgroundColor: "transparent !important;",
    "&>svg>path": {
      fill: "main.white",
    },
    "&:active, &:visited, &:focus, &:focus-within, &:focus-visible, &:target, &:hover":
      {
        transitionProperty: "none !important",
        animation: "none !important",
        backgroundColor: "transparent !important",
      },
    "&:focus-visible": {
      outline: "none !important",
      outlineColor: "transparent",
      boxShadow: "none !important",
      border: "none",
    },
  },
});

const PhotoSlide = ({ src, alt }) => {
  const { onOpen, isOpen, onClose } = useDisclosure();
  const STYLES = generateStyles();
  return (
    <Box as="figure" sx={STYLES.photoSlideContainer}>
      <Box as="div" sx={STYLES.imageContainer}>
        <img
          style={STYLES.image}
          src={`https://bvsq.mk/cdn/${src}`}
          alt={alt}
          onClick={onOpen}
        />
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent sx={STYLES.modal}>
          <Box as="div" sx={STYLES.modalImageContainer}>
            <img
              style={{ ...STYLES.modalImage, ...STYLES.image }}
              src={`https://bvsq.mk/cdn/${src}`}
              alt={alt}
            />
          </Box>

          <ModalCloseButton sx={STYLES.closeButton} />
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PhotoSlide;

PhotoSlide.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
};
