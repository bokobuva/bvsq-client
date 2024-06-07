import { useRef, useState, useContext, useEffect } from "react";
import Section from "../common/Section/Section";
import {
  Text,
  Flex,
  Box,
  SimpleGrid,
  Divider,
  Heading,
  useTheme,
} from "@chakra-ui/react";
import ProductPurchaseForm from "../common//ProductPurchaseForm/ProductPurchaseForm";
import ConfirmAddToCartModal from "../common/ConfirmAddToCartModal/ConfirmAddToCartModal";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { Context } from "../../context/GlobalContext";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import ProductDetailsImagesCarousel from "../common//ProductDetailsImagesCarousel/ProductDetailsImagesCarousel";
import ShopCard from "../common/ShopCard/ShopCard";
import { useParams } from "react-router";
import { API } from "../../constants/API";

const generateStyles = (theme) => ({
  mainWrapper: {
    flexDirection: "column",
    alignItems: "flex-start",
    "& > div:first-of-type": {
      flexDirection: "column",
    },
    "@media (min-width: 700px)": {
      width: "80%",
      margin: "0 auto",
    },
    "@media (min-width: 850px)": {
      flexDirection: "row",
      width: "100%",
    },
  },
  thumbnailWrapper: {
    width: "55px",
    height: "55px",
    borderRadius: "0.4rem",
    overflow: "hidden",
    verticalAlign: "middle",
    padding: "0.5rem",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "2px 2px 5px 0px rgba(130,128,128, 0.25)",
    backgroundColor: "transparent",
    opacity: 0.7,
    position: "relative",
    _active: {
      border: "1px solid main.armyGreen",
      opacity: 1,
    },
    "& img": {
      objectFit: "cover",
      width: "100%",
    },
    "@media(min-width: 600px)": {
      width: "80px",
      height: "80px",
    },
  },
  mainImgWrapper: {
    padding: "none",
    borderRadius: "0.25rem",
    // backgroundColor: "transparent",
    backgroundColor: "rgba(211, 211, 211, 0.35)",
    boxShadow: "2px 2px 5px 0px rgba(130,128,128, 0.25)",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
    aspectRatio: "1/1",
    margin: "0 auto 1rem auto",
    "@media (min-width: 325px)": {
      width: "100%",
    },
    "@media (min-width: 370px)": {
      width: "300px",
    },
    "@media (min-width: 400px)": {
      width: "330px",
    },

    "@media (min-width: 600px)": {
      width: "400px",
      height: "400px",
    },
    "@media (min-width: 700px)": {
      width: "450px",
      height: "450px",
    },
    "@media (min-width: 992px)": {
      width: "500px",
      height: "500px",
    },
  },
  descWrapper: {
    width: "100%",
    "@media (min-width: 850px)": {
      marginLeft: "2rem",
      width: "calc(100% -80px -500px -2rem)",
    },
    "@media (min-width: 1200px)": {
      width: "calc(100% -80px -600px -2rem)",
    },
  },
  galleryWrapper: {
    "@media (min-width: 325px)": {
      width: "fit-content",
      margin: "0 auto",
    },
  },
  title: {
    maxWidth: "500px",
    margin: "16px auto 8px auto",
    fontSize: 42,
    lineHeight: "46px",
    color: theme.colors.main.logoGrey,

    textAlign: "center",
    "@media(min-width: 1280px)": {
      margin: "1rem auto",
      fontSize: 42,
      lineHeight: "36px",
      maxWidth: "80%",
    },
    "@media(max-width: 768px)": {
      maxWidth: "325px",
      margin: "8px auto",
      fontSize: 34,
      lineHeight: "36px",
    },
    "@media(max-width: 425px)": {
      fontSize: 32,
      lineHeight: "32px",
    },
  },
  subTitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.main.logoGrey,
    marginBottom: "48px",
    "@media (max-width: 768px)": {
      fontSize: 20,
    },
    "@media (max-width: 425px)": {
      fontSize: 16,
    },
  },

  tabletDblock: {
    display: "block",
    "@media(min-width: 850px)": {
      display: "none",
    },
  },
  tabletDnone: {
    display: "none",
    "@media(min-width: 850px)": {
      display: "block",
    },
  },

  relatedProductsWrapperBox: {
    width: "fit-content",
    margin: "0 auto",
    "@media(min-width: 550px) and (max-width: 649px)": {
      width: "90%",
    },
    "@media(min-width: 650px) and (max-width: 700px)": {
      width: "85%",
    },
    "@media(min-width: 701px) and (max-width: 767px)": {
      width: "80%",
    },
    "@media(min-width: 768px) and (max-width: 849px)": {
      width: "90%",
    },
    "@media(min-width: 850px) and (max-width: 1029px)": {
      width: "85%",
    },
    "@media(min-width: 1030px)": {
      width: "80%",
    },
    "@media(min-width: 1280px)": {
      width: "100%",
    },
  },
});

const Product = () => {
  const params = useParams();
  const theme = useTheme();
  const STYLES = generateStyles(theme);
  const { cartItems } = useContext(Context);
  const [isCartInformationModal, setIsCartInformationModal] = useState(false);
  const [product, setProduct] = useState({});
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [currentImage, setCurrentImage] = useState("");
  const [productQuantity, setProductQuantity] = useState(
    cartItems?.find((product) => product.id == params.productId)?.quantity ?? 1
  );
  const imgBoxRef = useRef();

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "product", { ID: params.productId }))
      .then((response) => {
        setProduct({
          ...response.data,
          images: [
            response.data.thumbnail,
            response.data.thumbnail,
            response.data.thumbnail,
          ],
        });
        setCurrentImage(response.data.thumbnail);
      })
      .catch((error) => console.error(error));
  }, [params.productId]);

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "allProducts"))
      .then((response) =>
        setRelatedProducts(
          response.data
            .filter(
              (item) =>
                item.category === product.category_name &&
                item.id !== product.id &&
                item.stock >= 1
            )
            .slice(0, 4)
        )
      )
      .catch((error) => console.error(error));
  }, [product.category_name, product.id]);

  return (
    <Section>
      <ThemeContainer>
        {product && (
          <>
            <ConfirmAddToCartModal
              product={product}
              productQuantity={productQuantity}
              isOpen={isCartInformationModal}
              onClose={() => setIsCartInformationModal(false)}
              fromProductDetails
            />

            <Flex sx={STYLES.mainWrapper}>
              <Flex sx={{ width: "100%", margin: "0 auto" }}>
                <ArmyHeading sx={{ ...STYLES.title, ...STYLES.tabletDblock }}>
                  {product.name}
                </ArmyHeading>
                <Box
                  ref={imgBoxRef}
                  sx={STYLES.mainImgWrapper}
                  onClick={() => setIsCartInformationModal(false)}
                >
                  <ProductDetailsImagesCarousel
                    images={[currentImage, ...(product.images ?? [])]}
                  />
                </Box>
              </Flex>
              <Box sx={STYLES.descWrapper}>
                <Flex
                  flexDirection="column"
                  justify="space-between"
                  height="100%"
                >
                  <ArmyHeading sx={{ ...STYLES.title, ...STYLES.tabletDnone }}>
                    {product.name}
                  </ArmyHeading>

                  <Box mb="3">
                    <Text as="p" fontSize="2xl" fontWeight="bold" py="2rem">
                      {`${product.price} MKD`}
                    </Text>
                    <Box>
                      <ProductPurchaseForm
                        product={product}
                        setProductQuantity={setProductQuantity}
                        productQuantity={productQuantity}
                        queryData={params.productId}
                        onOpen={() => setIsCartInformationModal(true)}
                      />
                    </Box>
                    <Divider my="2rem" />
                    <Box
                      dangerouslySetInnerHTML={{
                        __html: product.description,
                      }}
                    />
                  </Box>
                </Flex>
              </Box>
            </Flex>
          </>
        )}

        <Divider my="4rem" border="1px solid grey" />
        {relatedProducts.length > 0 && (
          <>
            <Heading as="h4" size="lg" mb="2rem">
              Related products:
            </Heading>
            <SimpleGrid
              columns={{
                base: 2,
                sm: 2,
                md: 3,
                lg: 3,
                xl: 4,
              }}
              spacing={4}
            >
              {relatedProducts?.map((item, index) => (
                <ShopCard
                  key={index}
                  product={item}
                  onOpen={() => setIsCartInformationModal(true)}
                />
              ))}
            </SimpleGrid>
          </>
        )}
      </ThemeContainer>
    </Section>
  );
};

export default Product;
