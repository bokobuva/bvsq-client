import { useState } from "react";
import {
  FormControl,
  Input,
  InputGroup,
  InputLeftAddon,
  Text,
  Textarea,
  InputRightElement,
  IconButton,
  Icon,
} from "@chakra-ui/react";
import { WarningIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import PropTypes from "prop-types";

const STYLES = {
  contactFormInputStyles: {
    "& input, & textarea": {
      border: "none",
      backgroundColor: "rgba(100, 100, 100, 0.5)",
      outline: "none",
      outlineOffset: "0",
      color: "main.white",
      "&::placeholder": {
        color: "main.customGrey",
      },
      "&:focus-visible": {
        borderColor: "transparent",
        boxShadow: "none",
      },
    },
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
    },
  },

  checkoutFormInputStyles: {
    "& input, & textarea": {
      backgroundColor: "rgba(211, 211, 211, 0.6)",
    },
  },
};

const CustomInputField = ({
  fieldName,
  placeHolder,
  type,
  register,
  errors,
  fromContact,
  noMb,
  onChange,
}) => {
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);

  return (
    <FormControl
      sx={
        fromContact
          ? STYLES.contactFormInputStyles
          : STYLES.checkoutFormInputStyles
      }
    >
      {type === "textArea" ? (
        <Textarea
          {...register(fieldName)}
          type="text"
          placeholder={placeHolder}
          resize="vertical"
          onChange={onChange}
        />
      ) : fieldName === "password" || fieldName === "confirmPassword" ? (
        <InputGroup size="md">
          <Input
            {...register(fieldName)}
            type={show ? "text" : "password"}
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
            onChange={onChange}
          />
          <InputRightElement>
            <IconButton
              size="sm"
              onClick={handleClick}
              sx={{ backgroundColor: "transparent" }}
            >
              <Icon as={show ? ViewOffIcon : ViewIcon} verticalAlign="middle" />
            </IconButton>
          </InputRightElement>
        </InputGroup>
      ) : (
        <InputGroup>
          {fieldName === "number" && <InputLeftAddon>+389</InputLeftAddon>}
          <Input
            {...register(fieldName)}
            type="text"
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
            onChange={onChange}
          />
        </InputGroup>
      )}
      <Text
        color="red"
        role="alert"
        textAlign="left"
        marginBottom="0.75rem"
        visibility={errors[fieldName] ? "visible" : "hidden"}
      >
        <WarningIcon />
        {errors[fieldName]?.message || 0}
      </Text>
    </FormControl>
  );
};

export default CustomInputField;

CustomInputField.propTypes = {
  video: PropTypes.object,
  fieldName: PropTypes.string,
  placeHolder: PropTypes.string,
  type: PropTypes.string,
  register: PropTypes.func,
  errors: PropTypes.object,
  fromContact: PropTypes.bool,
  noMb: PropTypes.bool,
  onChange: PropTypes.func,
};
