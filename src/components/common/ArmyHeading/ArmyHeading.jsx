import { Text } from "@chakra-ui/react";
import PropTypes from "prop-types";

const ArmyHeading = ({ children, ...props }) => {
  return (
    <Text as="h2" style={{ fontFamily: "StenciliaA" }} {...props}>
      {children}
    </Text>
  );
};

export default ArmyHeading;

ArmyHeading.propTypes = {
  children: PropTypes.node,
};
