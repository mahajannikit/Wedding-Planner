import { Box } from "@mui/material";
import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
import { selectBlogCategories } from "@src/store/slices/siteGlobals";
import { transformImagePath } from "@src/utils/commonFn";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
import CategoryCard from "@src/components/Global/Card/CategoryCard/CategoryCard";
import { ROUTES } from "@src/lib/constants/routes";
import { useRouter } from "next/router";

import { styles } from "./latestBlogs.styles";

const staticAllCategory = {
  id: "allBlogsId",
  title: "All",
  src: "/assets/images/blogCategoryAllThumbnail.jpeg",
  href: `${ROUTES.BLOG.INDEX}`,
};

function LatestBlogsCategoryCarousel({ selectedBlogCategory }) {
  const router = useRouter();
  const blogCategories = useSelector(selectBlogCategories);

  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (selectedBlogCategory?._id) {
      return selectedBlogCategory._id;
    }
    return staticAllCategory.id;
  });

  const slides = useMemo(() => {
    let allData = blogCategories.map((data) => ({
      id: data._id,
      title: data.categoryName,
      src: transformImagePath(data.banner),
      href: `${ROUTES.BLOG.INDEX}${data.categorySlug}`,
    }));

    if (selectedBlogCategory?._id) {
      allData = allData.filter((category) => category.id !== selectedBlogCategory._id);

      allData.unshift({
        id: selectedBlogCategory._id,
        title: selectedBlogCategory.categoryName,
        src: transformImagePath(selectedBlogCategory.banner),
        href: `${ROUTES.BLOG.INDEX}${selectedBlogCategory.categorySlug}`,
      });
    }

    allData.unshift(staticAllCategory);

    return allData;
  }, [
    blogCategories,
    selectedBlogCategory?._id,
    selectedBlogCategory?.banner,
    selectedBlogCategory?.categoryName,
    selectedBlogCategory?.categorySlug,
  ]);

  const swiperRef = useRef(null);

  const setSwiper = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  const carouselParams = {
    breakpoints: {
      [BREAKPOINTS.XS]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.S]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.M]: {
        spaceBetween: 16,
      },
      [BREAKPOINTS.L]: {
        spaceBetween: 24,
      },
    },
    mousewheel: { forceToAxis: true },
    scrollbar: { draggable: true },
  };

  const handleCategoryClick = ({ id, href }) => {
    setSelectedCategory(id);

    if (id !== staticAllCategory.id) {
      router.push(href);
    } else {
      router.push(ROUTES.GALLERY.INDEX);
    }
  };

  const resetSelectedTag = () => {
    setSelectedCategory(staticAllCategory.id);
    router.push(ROUTES.BLOG.INDEX);
  };

  // @ Effect
  useEffect(() => {
    setSelectedCategory(() => {
      if (selectedBlogCategory?._id) {
        return selectedBlogCategory._id;
      }
      return staticAllCategory.id;
    });
  }, [selectedBlogCategory]);

  return (
    <Box css={styles.carouselWrapper}>
      <CarouselDynamic
        shortSwipes
        params={carouselParams}
        containerClassName="carousel-container"
        itemClassName="carousel-item"
        getSwiper={setSwiper}
      >
        {slides.map((slide) => (
          <CategoryCard
            key={slide.id}
            {...slide}
            customClickHandler={
              slide.id === staticAllCategory.id ? resetSelectedTag : handleCategoryClick
            }
            isActive={selectedCategory === slide.id}
          />
        ))}
      </CarouselDynamic>
    </Box>
  );
}

export default LatestBlogsCategoryCarousel;
