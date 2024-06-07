import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/common/Layout/Layout";
import Home from "./components/Home/Home";
import Gallery from "./components/Gallery/Gallery";
import Shop from "./components/Shop/Shop";
import ShoppingCartPage from "./components/Cart/Cart";
import { API } from "./constants/API";
import News from "./components/News/News";
import NewsArticle from "./components/NewsArticle/NewsArticle";
import Product from "./components/Product/Product";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path={API.createAppPath("gallery")} element={<Gallery />} />
          <Route path={API.createAppPath("shop")} element={<Shop />} />
          <Route path={"shop/:productId"} element={<Product />} />
          <Route
            path={API.createAppPath("cart")}
            element={<ShoppingCartPage />}
          />
          <Route path={API.createAppPath("news")} element={<News />} />
          <Route path={"news/:blogId"} element={<NewsArticle />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
