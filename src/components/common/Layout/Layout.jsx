import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import { Box, useTheme } from "@chakra-ui/react";
import PropTypes from "prop-types";
import { Outlet } from "react-router";
import Pricing from "../../Pricing/Pricing";
import { useEffect, useState } from "react";
import { API } from "../../../constants/API";

const generateStyles = (theme) => ({
  pb3: {
    paddingBottom: "3rem",
    "@media(min-width: 426px)": {
      padding: 0,
    },
  },
  main: {
    backgroundColor: theme.colors.main.lightGrey,
    minHeight: "calc(100dvh - 500px - 55.14px)",
    fontDisplay: "swap",
    display: "flex",
    flexDirection: "column",
    paddingTop: 0,
    "& > section": {
      flexGrow: "1",
    },
    "@media(min-width: 426px) and (max-width: 768px)": {
      paddingTop: "3rem",
    },
    "@media(min-width: 769px)": {
      paddingTop: "55px",
    },
  },
});

const Layout = ({ className }) => {
  const theme = useTheme();
  const STYLES = generateStyles(theme);
  const [pricingData, setPricingData] = useState([]);

  useEffect(() => {
    API.axios
      .get(API.createApiRoute("GET", "pricing"))
      .then((response) => setPricingData(response.data));
  }, []);

  return (
    <Box sx={STYLES.pb3}>
      <Header className={className} />
      <Box as="main" sx={STYLES.main} className={className}>
        <Outlet />
      </Box>
      <Pricing pricingData={pricingData} />
      <Footer className={className} />
    </Box>
  );
};

export default Layout;

Layout.propTypes = {
  className: PropTypes.string,
};
