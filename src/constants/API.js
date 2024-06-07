import axios from "axios";

const axiosSetup = axios.create({
  baseURL: "/api",
});

const createApiRoute = (method, routeKey, dynamicEndpoint) => {
  let apiRoute = API.routes[method][routeKey];

  if (dynamicEndpoint) {
    for (const key in dynamicEndpoint) {
      apiRoute = apiRoute.replace(`{${key}}`, dynamicEndpoint[key]);
    }
  }

  return apiRoute;
};

const createAppPath = (pathKey, dynamicPathData, dynamicEndpoint) => {
  let appPath = API.paths[pathKey];

  if (dynamicEndpoint) {
    for (const key in dynamicPathData) {
      appPath = appPath.replace(`{${key}}`, dynamicPathData[key]);
    }
  }

  return appPath;
};

export const API = {
  axios: axiosSetup,
  createApiRoute,
  createAppPath,
  routes: {
    GET: {
      pricing: "/pricings",
      allProducts: "/product",
      productsLimit: "/product?limit={LIMIT}",
      productsOffset: "/product?limit={LIMIT}&offset={OFFSET}",
      product: "/product/{ID}",
      featuredProducts: "/product/featured",
      featuredProductsLimit: "/product/featured?limit={LIMIT}",
      featuredProductsOffset: "/product/featured?limit={LIMIT}&offset={OFFSET}",
      allPhotos: "/gallery",
      photosLimit: "/gallery?limit={LIMIT}",
      photosOffset: "/gallery?limit={LIMIT}&offset={OFFSET}",
      allNews: "/blog",
      getNewsLimit: "/blog?limit={LIMIT}",
      getNewsOffset: "/blog?limit={LIMIT}&offset={OFFSET}",
      getNewsArticle: "/blog/{ID}",
    },
    POST: {
      contacts: "/contacts",
      orders: "/orders",
    },
  },
  paths: {
    news: "/news",
    article: "/news/{ARTICLE_ID}",
    gallery: "/gallery",
    shop: "/shop",
    product: "/shop/{PRODUCT_ID}",
    cart: "/cart",
    checkout: "/checkout",
    videos: "/videos",
    login: "/login",
  },
};
