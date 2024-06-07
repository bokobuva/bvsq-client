import { Box, forwardRef } from "@chakra-ui/react";

const generateStyles = (background) => ({
  container: {
    padding: "40px 0 74px 0",
    position: "relative",
    background: background
      ? background
      : "linear-gradient(0deg, rgba(228,228,228,1) 0%, rgba(255,255,255,1) 30%, rgba(255,255,255,1) 100%)",
    "@media (max-width: 425px)": {
      padding: "32px 0",
    },
  },
  subcontainer: {
    height: "55px",
    visibility: "hidden",
    position: "absolute",
    top: "-55px",
    "@media (max-width: 425px)": {
      height: "0px",
      top: "0px",
    },
  },
});

const Section = forwardRef(({ sx, background, id, ...props }, ref) => {
  const STYLES = generateStyles(background);
  return (
    <Box
      as={"section"}
      ref={ref}
      sx={{ ...STYLES.container, ...sx }}
      {...props}
    >
      <Box id={id} sx={STYLES.subcontainer} />
      {props.children}
    </Box>
  );
});

export default Section;
