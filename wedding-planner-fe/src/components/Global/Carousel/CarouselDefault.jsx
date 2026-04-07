import { Children, isValidElement, useCallback, useEffect, useRef } from "react";
import {
  EffectCoverflow,
  FreeMode,
  Mousewheel,
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Virtual,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

function Carousel({
  activeSlide,
  children,
  containerClassName,
  centerActiveSlide = false,
  freeScroll = true,
  shortSwipes = false, // By default, prevent short Swipes to avoid (none) clicking bug
  getSwiper,
  params = {},
  itemClassName,
  itemTag,
  threshold = 5, // By default, add a threshold of 10 to avoid (none) clicking bug
  renderNextButton,
  renderPrevButton,
  ...rest
}) {
  const swiperRef = useRef(null);
  const finalParams = {
    centeredSlides: centerActiveSlide,
    direction: "horizontal", // Enable horizontal scrolling
    grabCursor: true,
    shortSwipes,
    slidesPerView: "auto",
    threshold,
    ...params,
  };

  const modules = [];
  if (freeScroll) {
    modules.push(FreeMode);
    modules.push(Mousewheel);
  }
  if (finalParams.coverFlowEffect) {
    modules.push(EffectCoverflow);
  }
  if (finalParams.navigation) {
    modules.push(Navigation);
  }
  if (finalParams.pagination) {
    modules.push(Pagination);
  }

  if (finalParams.virtual) {
    modules.push(Virtual);
  }

  modules.push(Scrollbar);
  modules.push(A11y);

  const onSwiper = useCallback(
    (swiper) => {
      swiperRef.current = swiper;
      if (getSwiper) {
        getSwiper(swiper);
      }
    },
    [getSwiper]
  );

  useEffect(() => {
    if (!centerActiveSlide) {
      return;
    }

    if (swiperRef.current && activeSlide !== undefined && activeSlide > -1) {
      swiperRef.current.slideTo(activeSlide);
    }
  }, [activeSlide, centerActiveSlide]);

  return (
    <Swiper
      className={containerClassName}
      onSwiper={onSwiper}
      modules={modules}
      {...rest}
      {...finalParams}
    >
      {finalParams.navigation && renderNextButton && renderNextButton()}
      {finalParams.navigation && renderPrevButton && renderPrevButton()}
      {Children.map(children, (child) => {
        if (isValidElement(child)) {
          return (
            <SwiperSlide tag={itemTag} key={child} className={itemClassName}>
              {child}
            </SwiperSlide>
          );
        }
        return null;
      })}
    </Swiper>
  );
}

export default Carousel;
