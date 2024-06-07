import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Text, Flex, Select } from "@chakra-ui/react";

const ShopPageFiltersByRelevance = ({
  setDisplayedProducts,
  displayedProducts,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    value === 1
      ? setDisplayedProducts([
          ...displayedProducts.sort((a, b) => a.price - b.price),
        ])
      : value === 2
      ? setDisplayedProducts([
          ...displayedProducts.sort((a, b) => b.price - a.price),
        ])
      : value === 3
      ? setDisplayedProducts([
          ...displayedProducts.sort(
            (a, b) => new Date(a.created_at) - new Date(b.created_at)
          ),
        ])
      : setDisplayedProducts(displayedProducts);
  }, [value, displayedProducts, setDisplayedProducts]);

  return (
    <Flex alignItems="center">
      <Text as="p" w="25%">
        Sort by:
      </Text>
      <Select
        border="1px solid grey"
        width="100%"
        paddingY="1rem"
        placeholder="Sort by relevance"
        verticalAlign="center"
        flexGrow="1"
        onChange={(event) => setValue(+event.target.value)}
      >
        <option value={1}>Low to high</option>
        <option value={2}>High to low</option>
        <option value={3}>Most recent</option>
      </Select>
    </Flex>
  );
};

ShopPageFiltersByRelevance.propTypes = {
  setDisplayedProducts: PropTypes.func.isRequired,
  displayedProducts: PropTypes.array.isRequired,
};

export default ShopPageFiltersByRelevance;
