import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import ArmyHeading from "../common/ArmyHeading/ArmyHeading";
import ErrorComponent from "../common/Error/Error";
import NewsCard from "../common/NewsCard/NewsCard";
import Section from "../common/Section/Section";
import ThemeContainer from "../common/ThemeContainer/ThemeContainer";
import { API } from "../../constants/API";
import { GENERAL_ERROR } from "../../constants/FEConstants";

const STYLES = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    a: {
      width: "min(250px, calc(25% - 12px))",
      aspectRatio: "1/1",
      height: "unset",
    },
    "@media (max-width: 768px)": {
      a: {
        width: "calc(50% - 8px)",
      },
    },
    "@media (max-width: 425px)": {
      a: {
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

const News = ({ initialNewsData = [] }) => {
  const [newsData, setNewsData] = useState(initialNewsData);

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        const response = await API.axios.get(
          API.createApiRoute("GET", "allNews")
        );
        setNewsData(response.data);
      } catch (error) {
        console.error(error);
        setNewsData(GENERAL_ERROR);
      }
    };

    if (!initialNewsData.length) {
      fetchNewsData();
    }
  }, [initialNewsData]);

  if (newsData?.message) {
    return <ErrorComponent error={newsData} />;
  }

  return (
    <Section>
      <ThemeContainer>
        <ArmyHeading sx={STYLES.title}>Our latest news</ArmyHeading>
      </ThemeContainer>
      <ThemeContainer sx={STYLES.container}>
        {newsData?.length > 0 &&
          newsData.map((article) => <NewsCard {...article} key={article.id} />)}
      </ThemeContainer>
    </Section>
  );
};

News.propTypes = {
  initialNewsData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      imgSrc: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ),
};

export default News;
