import { generateCustomSliderStyles } from "./customSliderStyles";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import ThemeContainer from "../ThemeContainer/ThemeContainer";
import PropTypes from "prop-types";

const CustomVideoSlider = ({ children }) => {
  const [isLargerThan768, setIsLargerThan768] = useState(undefined);

  const SLIDER_STYLES = generateCustomSliderStyles();
  const sliderRef = useRef();
  // const [slider, dispatchSlider] = useReducer(customSliderReducer, initialSliderState)
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(null);
  const [scrollLeft, setScrollLeft] = useState(null);
  useEffect(() => {
    const isLarger = window.matchMedia("(min-width: 768px)");
    setIsLargerThan768(isLarger.matches);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - sliderRef?.current?.offsetLeft;
      const walk = (x - startX) * 2; //scroll-fast
      sliderRef.current.scrollLeft = scrollLeft - walk;
    },
    [isDown, scrollLeft, startX]
  );

  const handleMouseDown = useCallback((e) => {
    setIsDown(true);
    setStartX(e.pageX - sliderRef?.current?.offsetLeft);
    setScrollLeft(sliderRef?.current?.scrollLeft);
  }, []);

  return (
    <>
      {isLargerThan768 && (
        <ThemeContainer
          ref={sliderRef}
          sx={SLIDER_STYLES.baseStyles}
          onMouseDown={(e) => handleMouseDown(e)}
          onMouseUp={() => setIsDown(false)}
          onMouseLeave={() => setIsDown(false)}
          onMouseMove={handleMouseMove}
        >
          {children}
        </ThemeContainer>
      )}
      {!isLargerThan768 && (
        <ThemeContainer ref={sliderRef} sx={SLIDER_STYLES.baseStyles}>
          {children}
        </ThemeContainer>
      )}
    </>
  );
};

CustomVideoSlider.propTypes = {
  children: PropTypes.node.isRequired,
};
const MemoizedCustomVideoSlider = memo(CustomVideoSlider);
MemoizedCustomVideoSlider.displayName = "CustomVideoSlider";

export default MemoizedCustomVideoSlider;
