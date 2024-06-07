import { Button } from "@chakra-ui/react";
import PropTypes from "prop-types";

const STYLES = {
  button: {
    "&:hover": {
      backgroundColor: "main.armyGreenLight",
      cursor: "pointer",
    },
  },
};

const DefaultButton = ({
  onClick,
  children,
  sx = {},
  as = "button",
  ...props
}) => {
  return (
    <Button
      sx={{ ...STYLES.button, ...sx }}
      {...props}
      as={as}
      onClick={onClick}
    >
      {children}
    </Button>
  );
};

DefaultButton.propTypes = {
  onClick: PropTypes.func,
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
  as: PropTypes.string,
};

export default DefaultButton;
