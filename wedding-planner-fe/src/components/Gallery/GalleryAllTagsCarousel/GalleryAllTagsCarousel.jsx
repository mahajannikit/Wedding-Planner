import { Box, Skeleton, Tooltip } from "@mui/material";
import StyledChip from "@src/components/Global/Mui/StyledChip";
// import { BREAKPOINTS } from "@src/lib/constants/breakpoints";
// import { getAllTagsUngrouped } from "@src/services/api/tags.services";
import {
  // useCallback,
  useEffect,
  useMemo,
  // useRef,
  useState,
} from "react";
// import CarouselDynamic from "@src/components/Global/Carousel/Carousel";
// import { useInfiniteQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { useGetAllTagsUngrouped } from "@src/services/api/tags.services";
import { incrementView } from "@src/services/api/view.service";
import { styles } from "./galleryAllTagsCarousel.styles";
// import { useSlidesPerView } from "./useSlidesPerView";

const staticAllTag = {
  _id: "allTagsId",
  tagLabel: "All",
};

function GalleryAllTagsCarousel({ selectedTagDetails, tags, query, totalCount }) {
  const router = useRouter();
  const queryParams = useMemo(
    () => ({
      limit: 12,
      searchTerm: query,
      sortOn: "views",
      sort: -1,
      page: 1,
    }),
    [query]
  );
  const { data: tagsData, isFetching: loading } = useGetAllTagsUngrouped(queryParams, {
    data: tags,
    totalCount: totalCount || 0,
  });
  // const slidesPerView = useSlidesPerView();
  // @ API,
  // const fetchTags = ({ pageParam }) =>
  //   getAllTagsUngrouped({
  //     page: pageParam,
  //     sortOn: "views",
  //     sort: -1,
  //     limit: 12,
  //   });

  // const {
  //   data,
  //   // fetchNextPage,
  //   // hasNextPage,
  //   isFetchingNextPage,
  // } = useInfiniteQuery({
  //   queryKey: ["tags"],
  //   queryFn: fetchTags,
  //   initialPageParam: 1,
  //   getNextPageParam: (lastPage, allPages) => {
  //     const pagesFetched = allPages.reduce((total, page) => total + page.data.length, 0);
  //     if (pagesFetched < lastPage.totalCount) {
  //       return allPages.length + 1;
  //     }
  //     return undefined;
  //   },
  //   initialData: () => ({
  //     pages: [
  //       {
  //         data: tags,
  //         totalCount,
  //       },
  //     ],
  //     pageParams: [undefined],
  //   }),
  // });

  // @ Static Data
  const [selectedTag, setSelectedTag] = useState(() => {
    if (selectedTagDetails?._id) {
      return selectedTagDetails;
    }
    return staticAllTag;
  });
  // const swiperRef = useRef(null);

  // const setSwiper = useCallback((swiper) => {
  //   swiperRef.current = swiper;
  // }, []);

  // const carouselParams = {
  //   spaceBetween: 16,
  //   slidesPerView,
  //   breakpoints: {
  //     [BREAKPOINTS.XS]: {
  //       spaceBetween: 16,
  //     },
  //     [BREAKPOINTS.S]: {
  //       spaceBetween: 16,
  //     },
  //     [BREAKPOINTS.M]: {
  //       spaceBetween: 16,
  //     },
  //     [BREAKPOINTS.L]: {
  //       spaceBetween: 24,
  //       slidesPerView: 12,
  //     },
  //   },
  //   mousewheel: { forceToAxis: true },
  //   scrollbar: { draggable: true },
  //   virtual: true,
  // };

  // @Computed Data's:
  // Flatten the pages of reviews into a single array
  const allTagsData = useMemo(() => {
    let allData = tagsData?.data || [];

    if (selectedTagDetails?._id) {
      allData = allData.filter((tag) => tag._id !== selectedTagDetails?._id);
      allData.unshift(selectedTagDetails);
    } else {
      const allTagPresent = allData.filter((tag) => tag._id === staticAllTag._id);
      if (allTagPresent.length === 0) allData.unshift(staticAllTag);
    }

    return allData;
  }, [tagsData, selectedTagDetails]);

  // @Handlers:

  // const loadMoreData = useCallback(() => {
  //   if (hasNextPage && !isFetchingNextPage) {
  //     fetchNextPage();
  //   }
  // }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const handleTagsClick = (tag) => {
    setSelectedTag(tag);
    if (tag._id !== "allTagsId") {
      router.push(`${ROUTES.GALLERY.INDEX}${tag.tagSlug}`);
    } else {
      router.push(ROUTES.GALLERY.INDEX);
    }
  };

  const resetSelectedTag = () => {
    setSelectedTag(staticAllTag);
    router.push(ROUTES.GALLERY.INDEX);
  };
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (selectedTag && selectedTag._id !== "allTagsId") {
        incrementView({ categoryId: selectedTag._id, categoryName: "wedding" });
      }
    }, 5000);
    return () => clearTimeout(timeout);
  }, [selectedTag, selectedTag._id]);
  return (
    <Box css={styles.carouselWrapper}>
      {/* <CarouselDynamic
        shortSwipes
        params={carouselParams}
        containerClassName="carousel-container"
        itemClassName="carousel-item"
        getSwiper={setSwiper}
        onReachEnd={loadMoreData}
      > */}
      <>
        {allTagsData.map((slide) => (
          <Tooltip key={slide._id} title={slide.tagLabel}>
            <StyledChip
              isSelected={selectedTag._id === slide._id}
              onClickHandler={() => handleTagsClick(slide)}
              deleteHandler={
                selectedTag._id === slide._id && slide._id !== "allTagsId" ? resetSelectedTag : null
              }
              label={slide.tagLabel}
              customStyles={styles.tagsChip}
              customActiveStyles={styles.activeTagChip}
            />
          </Tooltip>
        ))}
        {loading && <Skeleton variant="rounded" width={69} height={32} css={styles.tagLoading} />}
      </>
      {/* </CarouselDynamic> */}
    </Box>
  );
}

export default GalleryAllTagsCarousel;
