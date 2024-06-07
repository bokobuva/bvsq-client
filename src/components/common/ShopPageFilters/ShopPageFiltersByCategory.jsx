import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useCheckboxGroup, Stack, Collapse, Button } from "@chakra-ui/react";
import CustomCheckbox from "../CustomCheckbox/CustomCheckbox";

const ShopPageFiltersByCategory = ({
  categories,
  products,
  setDisplayedProducts,
}) => {
  const { value, getCheckboxProps } = useCheckboxGroup({ defaultValue: "" });
  const [showFilters, setShowFilters] = useState(false);
  const handleToggleCollapse = () => setShowFilters(!showFilters);

  useEffect(() => {
    if (products && products.length > 0) {
      if (value.length === 0 || value.length === categories.length) {
        setDisplayedProducts(products);
      } else {
        setDisplayedProducts(
          products.filter((product) =>
            value.every(
              (valueCategory) => valueCategory === product.category.name
            )
          )
        );
      }
    }
  }, [value, products, categories.length, setDisplayedProducts]);

  return (
    <Stack width="100%" padding="1rem 0">
      <Button onClick={handleToggleCollapse}>
        Filter products by category
      </Button>
      <Collapse mt={4} in={showFilters} animateOpacity>
        {categories.map((category, index) => (
          <CustomCheckbox
            key={index}
            value={category}
            {...getCheckboxProps({ value: category })}
          />
        ))}
      </Collapse>
    </Stack>
  );
};

ShopPageFiltersByCategory.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
  products: PropTypes.array.isRequired,
  setDisplayedProducts: PropTypes.func.isRequired,
};

export default ShopPageFiltersByCategory;
