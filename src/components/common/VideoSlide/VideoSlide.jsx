import {
  Box,
  Text,
  Modal,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  useDisclosure,
} from "@chakra-ui/react";
import PropTypes from "prop-types";

const generateStyles = () => ({
  videoSlideContainer: {
    width: "100%",
    position: "relative",
    display: "inline-block",
    scrollSnapAlign: "start",
    borderRadius: "8px",
    overflow: "hidden",
    img: {
      width: "100%",
      aspectRatio: "16/9",
    },
    "&:not(:last-child)": {
      marginRight: "30px",
    },
  },
  videoSlide: {
    width: "100%",
    height: "100%",
    position: "relative",
    svg: {
      width: "59px",
      position: "absolute",
      top: "50%",
      left: "50%",
      translate: "-50% -50%",
    },
  },
  videoTitle: {
    overflow: "hidden",
    maxWidth: "16ch",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    position: "absolute",
    top: "10px",
    zIndex: "9",
    color: "white",
    fontSize: "16px",
    left: "16px",
  },
  modal: {
    position: "absolute",
    minWidth: "80dvw",
    width: "max-content",
    aspectRatio: "16/9",
    maxHeight: "75dvh",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
    margin: 0,
    "&>iframe": {
      width: "100%",
      height: "100%",
    },
    "@media (max-width: 768px)": {
      minWidth: "90dvw",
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

const VideoSlide = ({ video }) => {
  const { onOpen, isOpen, onClose } = useDisclosure();
  const generateEmbedUrl = (link) => {
    const id = link.substring(link.indexOf("=") + 1);
    return `https://www.youtube-nocookie.com/embed/${id}`;
  };
  const STYLES = generateStyles();
  return (
    <Box as="article" sx={STYLES.videoSlideContainer}>
      <Box as="figure" sx={STYLES.videoSlide} onClick={onOpen}>
        <img src={video?.thumbnail} alt={video?.title} />
        <svg viewBox="0 0 29 20.06">
          <path
            d="m28.13,3.18c-.33-1.23-1.29-2.19-2.52-2.52C23.96.02,7.97-.29,3.33.68c-1.23.33-2.19,1.29-2.52,2.52C.07,6.47.01,13.53.83,16.88c.33,1.23,1.29,2.19,2.52,2.52,3.27.75,18.81.86,22.28,0,1.23-.33,2.19-1.29,2.52-2.52.79-3.56.85-10.19-.02-13.7Z"
            fill="red"
          />
          <path d="m18.23,10.03l-7.45-4.27v8.55l7.45-4.27Z" fill="#fff" />
        </svg>
        <Text sx={STYLES.videoTitle}>{video?.title}</Text>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent sx={STYLES.modal}>
          {video && (
            <iframe
              key={video.guid}
              src={generateEmbedUrl(video.link)}
              allowFullScreen="allowFullScreen"
            />
          )}
          <ModalCloseButton sx={STYLES.closeButton} />
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default VideoSlide;

VideoSlide.propTypes = {
  video: PropTypes.object,
};
