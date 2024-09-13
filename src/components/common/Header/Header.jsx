import { useContext, useEffect, useState } from "react";
import { Context } from "../../../context/GlobalContext";
import {
  Flex,
  Box,
  HStack,
  VStack,
  useBoolean,
  Icon,
  Collapse,
  Text,
  Badge,
  Tooltip,
} from "@chakra-ui/react";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import { useBreakpointValue } from "@chakra-ui/media-query";
import { Link } from "react-router-dom";
import styles from "./header.module.css";
import {
  YouTubeIcon,
  InstagramIcon,
  ShoppingCartWhiteIcon,
  ProfileIcon,
} from "../../../utils/icons";
import Logo from "./Logo";
import PropTypes from "prop-types";

const STYLES = {
  nav: {
    backgroundColor: "main.darkGrey",
    color: "white",
    position: "fixed",
    top: "0",
    left: "0",
    right: "0",
    zIndex: "1000",
    paddingY: 0,
    "@media (max-width: 425px)": {
      top: "unset",
      bottom: "0",
      borderTop: "1px solid",
      borderTopColor: "main.armyGreen",
    },
  },
  collapse: {
    padding: "30px 0",
    width: "90%",
    margin: "0 auto",
  },
  followUsText: { color: "main.customGrey" },
  socialMediaIconsContainerMobile: {
    svg: {
      width: "24px",
      height: "24px",
    },
  },
  cartItemsBadge: {
    backgroundColor: "main.logoGrey",
    color: "white",
    borderRadius: "50%",
    width: "1.1rem",
    height: "1.1rem",
    verticalAlign: "middle",
    position: "absolute",
    top: "-3px",
    right: "-8px",
    textAlign: "center",
    zIndex: 1001,
    "& span": {
      verticalAlign: "middle",
      textAlign: "center",
    },
  },
};

export const OutterLink = ({ link, name, style, text }) => {
  return (
    <a
      href={link}
      target="_blank"
      className={styles.customLink}
      aria-label={`Link to ${name}`}
      style={style}
    >
      {name === "youtube" ? <YouTubeIcon /> : <InstagramIcon />}
      {text}
    </a>
  );
};

OutterLink.propTypes = {
  link: PropTypes.string,
  name: PropTypes.string,
  style: PropTypes.object,
  text: PropTypes.string,
};

const Header = ({ className }) => {
  const { cartItems, YTChannelLink } = useContext(Context);
  const isMobile = useBreakpointValue({ base: true, md: false });
  const [isMenuOpen, setIsMenuOpen] = useBoolean();
  const [totalCartItemsQuantity, setTotalCartItemsQuantity] = useState(0);

  useEffect(() => {
    setTotalCartItemsQuantity(
      cartItems
        ?.map((item) => item.quantity)
        .reduce((acc, currentValue) => acc + currentValue, 0)
    );
  }, [cartItems]);

  return (
    <Flex as="nav" sx={STYLES.nav} className={className}>
      {/* Mobile navbar */}
      {isMobile ? (
        <Flex width="100%" direction="column">
          <Box>
            <Collapse in={isMenuOpen}>
              <Flex
                width="100%"
                alignContent="center"
                direction="column"
                flexGrow={1}
                spacing={4}
                sx={STYLES.collapse}
              >
                <VStack alignSelf="center">
                  <a href="/#pricing">Pricing</a>
                  <Link to="/gallery">Gallery</Link>
                  <Link to={YTChannelLink} target="_blank">
                    Videos
                  </Link>
                  <Link to="/news">News</Link>
                  <Link to="/shop">Shop</Link>
                  {totalCartItemsQuantity === 0 ? (
                    <Tooltip
                      label="There are no items in the shopping cart"
                      aria-label="A tooltip"
                    >
                      <Box sx={{ position: "relative" }}>
                        <Icon as={ShoppingCartWhiteIcon} fontSize="2rem" />
                        <Badge sx={STYLES.cartItemsBadge}>
                          {totalCartItemsQuantity}
                        </Badge>
                      </Box>
                    </Tooltip>
                  ) : (
                    <Box sx={{ position: "relative" }}>
                      <Link to="/cart" style={{ verticalAlign: "middle" }}>
                        <Icon as={ShoppingCartWhiteIcon} fontSize="2rem" />
                      </Link>
                      <Badge sx={STYLES.cartItemsBadge}>
                        <Text as="span">{totalCartItemsQuantity}</Text>
                      </Badge>
                    </Box>
                  )}
                </VStack>
                <VStack alignSelf="center" marginTop="3rem">
                  <HStack sx={STYLES.socialMediaIconsContainerMobile}>
                    <OutterLink
                      name="youtube"
                      link={YTChannelLink}
                      style={{ marginRight: "1em" }}
                    />
                    <OutterLink
                      name="instagram"
                      link="https://www.instagram.com/blackviperssquad/"
                      style={{ marginRight: "1em" }}
                    />
                    <Link
                      to="https://members.bvsq.mk"
                      className={styles.customLink}
                    >
                      <ProfileIcon />
                    </Link>
                  </HStack>
                </VStack>
              </Flex>
            </Collapse>
            <Flex
              justify="space-between"
              alignItems="center"
              width="90%"
              margin="0 auto"
              p={1}
            >
              <Box className={styles.logoWrapper}>
                <Link to="/">
                  <Logo />
                </Link>
              </Box>

              <Box>
                <Icon
                  aria-label="Open Menu"
                  size="lg"
                  bg="none"
                  alignSelf="end"
                  as={isMenuOpen === true ? CloseIcon : HamburgerIcon}
                  onClick={setIsMenuOpen.toggle}
                />
              </Box>
            </Flex>
          </Box>
        </Flex>
      ) : (
        // Desktop navbar
        <Flex
          justify="space-between"
          alignItems="center"
          width="90%"
          maxW={"1030px"}
          margin="0 auto"
          sx={{ padding: "8px 16px", svg: { marginLeft: "-5px" } }}
        >
          <Box className={styles.logoWrapper}>
            <Link to="/">
              <Logo />
            </Link>
          </Box>
          <Box>
            <HStack spacing={3}>
              <a href="/#pricing">Pricing</a>
              <Link to="/gallery">Gallery</Link>
              <Link to={YTChannelLink} target="_blank">
                Videos
              </Link>
              <Link to="/news">News</Link>
              <Link to="/shop">Shop</Link>
              <a href="#contact">Contact</a>
            </HStack>
          </Box>
          <Flex>
            <HStack spacing={3}>
              {totalCartItemsQuantity === 0 ? (
                <Tooltip
                  label="There are no items in the shopping cart"
                  aria-label="A tooltip"
                >
                  <Box sx={{ position: "relative" }}>
                    <Icon as={ShoppingCartWhiteIcon} fontSize="2rem" />
                    <Badge sx={STYLES.cartItemsBadge}>
                      {totalCartItemsQuantity}
                    </Badge>
                  </Box>
                </Tooltip>
              ) : (
                <Box sx={{ position: "relative" }}>
                  <Link to="/cart" style={{ verticalAlign: "middle" }}>
                    <Icon as={ShoppingCartWhiteIcon} fontSize="2rem" />
                  </Link>
                  <Badge sx={STYLES.cartItemsBadge}>
                    {totalCartItemsQuantity}
                  </Badge>
                </Box>
              )}
            </HStack>
            <HStack ml="2rem">
              <OutterLink
                name="youtube"
                link={YTChannelLink}
                style={{
                  marginRight: "1em",
                }}
              />
              <OutterLink
                name="instagram"
                link="https://www.instagram.com/blackviperssquad/"
                style={{
                  marginRight: "1em",
                }}
              />
              <Link to="https://members.bvsq.com" className={styles.customLink}>
                <ProfileIcon />
              </Link>
            </HStack>
          </Flex>
        </Flex>
      )}
    </Flex>
  );
};

export default Header;

Header.propTypes = {
  className: PropTypes.string,
};
