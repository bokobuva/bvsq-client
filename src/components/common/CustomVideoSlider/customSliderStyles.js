export const generateCustomSliderStyles = () => ({
  baseStyles: {
    height: "100%",
    margin: "0 auto",
    paddingBottom: "32px",
    paddingRight: 0,
    paddingLeft: 0,
    fontSize: 0,
    overflowX: "scroll",
    overflowY: "hidden",
    whiteSpace: "nowrap",
    "@media (max-width: 1030px)": {
      width: "90%",
      margin: "0 auto",
    },
    "@media (max-width: 768px)": {
      scrollBehavior: "smooth",
      scrollSnapType: "x mandatory",
      scrollSnapStop: "always",
      "&:hover": {
        cursor: "grabbing",
      },
    },
    "&::-webkit-scrollbar": {
      height: "2px",
      position: "relative",
    },
    "&::-webkit-scrollbar-track": {
      height: "1px",
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      height: "30px",
      background: "#5A5A5A",
    },
  },
});
