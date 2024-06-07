import { useEffect, useState } from "react";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import PhotoSlide from "../common/PhotoSlide/PhotoSlide";
import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { API } from "../../constants/API";

const STYLES = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    figure: {
      width: "min(250px, calc(25% - 12px))",
      aspectRatio: "16/13",
      height: "unset",
      img: {
        height: "100%",
        width: "unset",
      },
    },
    "figure:hover": {
      cursor: "pointer",
    },
    "@media (max-width: 768px)": {
      figure: {
        width: "calc(50% - 8px)",
      },
    },
    "@media (max-width: 425px)": {
      figure: {
        width: "100%",
      },
    },
  },
  title: {
    margin: "16px 0 8px 0",
    fontSize: 42,
    lineHeight: "46px",
    color: "main.armyGreen",
    marginBottom: "48px",
    "@media (max-width: 768px)": {
      maxWidth: "325px",
      margin: "8px auto",
      fontSize: 34,
      lineHeight: "36px",
    },
  },
};

const Gallery = () => {
  const [galleryData, setGalleryData] = useState([]);
  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        const response = await API.axios.get(
          API.createApiRoute("GET", "allPhotos")
        );
        // Set gallery data here
        // For example:
        setGalleryData(response.data);
      } catch (error) {
        console.error(error);
        // Handle error
      }
    };

    fetchGalleryData();
  }, []);

  return (
    <Section>
      <ThemeContainer>
        <ArmyHeading sx={STYLES.title}>
          Check out our most enthralling moments
        </ArmyHeading>
      </ThemeContainer>
      <ThemeContainer sx={STYLES.container}>
        {galleryData?.length > 0 &&
          galleryData.map((slide) => (
            <PhotoSlide key={slide} id={slide} src={slide} alt={slide} />
          ))}
      </ThemeContainer>
    </Section>
  );
};

export default Gallery;
