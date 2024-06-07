import PropTypes from "prop-types";
import { Box, Flex, Text, useCheckbox, chakra } from "@chakra-ui/react";

const CustomCheckbox = ({ value }) => {
  const { state, getCheckboxProps, getInputProps, getLabelProps } = useCheckbox(
    {
      value,
    }
  );

  return (
    <chakra.label
      display="flex"
      flexDirection="row"
      alignItems="center"
      gridColumnGap={2}
      maxW="40"
      rounded="lg"
      px={3}
      py={1}
      cursor="pointer"
    >
      <input {...getInputProps()} hidden />
      <Flex
        alignItems="center"
        justifyContent="center"
        border="2px solid"
        borderColor="green.500"
        w={4}
        h={4}
        {...getCheckboxProps()}
      >
        {state.isChecked && <Box w={2} h={2} bg="green.500" />}
      </Flex>
      <Text color="gray.700" {...getLabelProps()}>
        {value.name}
      </Text>
    </chakra.label>
  );
};

CustomCheckbox.propTypes = {
  value: PropTypes.object.isRequired,
};

export default CustomCheckbox;
