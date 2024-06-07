import { useContext, useEffect, useState } from "react";

import AboutUs from "../AboutUs/AboutUs";
import BlogSection from "../BlogSection/BlogSection";
import GallerySection from "../GallerySection/GallerySection";
import HeroBanner from "../HeroBanner/HeroBanner";
import ShopSection from "../ShopSection/ShopSection";
import VideosSection from "../VideosSection/VideosSectionHomepage";
import { API } from "../../constants/API";
import { GENERAL_ERROR, YT_REQUEST_URL } from "../../constants/FEConstants";
import { Context } from "../../context/GlobalContext";

export default function Home() {
  const [data, setData] = useState({
    YTchannel: {},
    newsData: [],
    galleryData: [],
    pricingData: [],
    products: [],
  });

  const { setYTChannelLink } = useContext(Context);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [galleryRes, newsRes, ytRes, productsRes] = await Promise.all([
          API.axios.get(API.createApiRoute("GET", "allPhotos")),
          API.axios.get(API.createApiRoute("GET", "allNews")),
          fetch(YT_REQUEST_URL),
          API.axios.get(API.createApiRoute("GET", "featuredProducts")),
        ]);
        const galleryData = galleryRes.data || GENERAL_ERROR;
        const newsData = newsRes.data || GENERAL_ERROR;
        const products = productsRes.data || GENERAL_ERROR;
        const YTData = await ytRes.json();

        setData({
          YTchannel: {
            ...YTData,
            items: [...YTData.items, ...YTData.items, ...YTData.items],
          },
          newsData: newsData.length > 20 ? newsData.slice(0, 20) : newsData,
          galleryData,
          products,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    setYTChannelLink(data.YTchannel?.feed?.link);
  }, [data.YTchannel, setYTChannelLink]);

  return (
    <>
      <HeroBanner />
      <AboutUs />
      <GallerySection galleryData={data.galleryData} />
      <VideosSection YTchannel={data.YTchannel} />
      <ShopSection products={data.products} />
      <BlogSection newsData={data.newsData} />
    </>
  );
}
