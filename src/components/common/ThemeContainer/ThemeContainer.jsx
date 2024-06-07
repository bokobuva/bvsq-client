import { forwardRef } from "react";
import PropTypes from "prop-types"; // Import PropTypes
import { Container } from "@chakra-ui/react";

const ThemeContainer = forwardRef(({ sx, ...props }, ref) => {
  return <Container ref={ref} {...props} maxW="1030px" sx={sx} />;
});

// Add PropTypes for the sx prop
ThemeContainer.propTypes = {
  sx: PropTypes.object, // Ensure that sx is an object
};

// Add the displayName property
ThemeContainer.displayName = "ThemeContainer";

export default ThemeContainer;
