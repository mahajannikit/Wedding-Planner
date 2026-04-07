import { VENUE_CATEGORY } from "@src/lib/constants/commonCategory.constants";
import { ROUTES } from "@src/lib/constants/routes";
import {
  selectSiteGlobals,
  selectTags,
  selectTrendingBlogs,
  selectTrendingWeddingTales,
  selectVendorCategories,
} from "@src/store/slices/siteGlobals";
import { transformImagePath } from "@src/utils/commonFn";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export const useMobileMenuData = () => {
  const siteGlobals = useSelector(selectSiteGlobals);
  const vendorCategories = useSelector(selectVendorCategories);
  const tagsData = useSelector(selectTags);
  const trendingWeddingTales = useSelector(selectTrendingWeddingTales)[0] || null;
  const trendingBlog = useSelector(selectTrendingBlogs)[0] || null;

  const venues = useMemo(() => {
    const venueCategory = siteGlobals?.vendorCategories?.find(
      (item) => item.categoryName === VENUE_CATEGORY.VENUES
    );

    const temp = venueCategory?.subCategory?.slice(0, 5)?.map((item) => ({
      id: item?._id,
      label: item?.subCategoryName,
      href: `${ROUTES.VENDOR.INDEX}${item?.subCategorySlug}`,
    }));

    if (venueCategory?.subCategory?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.vendorCategories]);

  const states = useMemo(() => {
    const temp = siteGlobals?.states?.slice(0, 5)?.map((item) => ({
      id: item._id,
      label: item.name,
      href: `${ROUTES.VENDOR.VENUES}?state=${item.abbreviation.toLowerCase()}`,
    }));

    if (siteGlobals?.states?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.states]);

  const cities = useMemo(() => {
    const temp = siteGlobals?.cities
      ?.filter((item) => item.isMetroCity)
      ?.slice(0, 5)
      .map((item) => ({
        id: item._id,
        label: item.name,
        href: `${ROUTES.VENDOR.VENUES}?state=${item.name.toLowerCase()}`,
      }));

    if (siteGlobals?.cities?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.VENDOR.VENUES}`,
      });
    }

    return temp;
  }, [siteGlobals?.cities]);

  const weddingVendors = useMemo(
    () =>
      vendorCategories.map((ctg) => {
        const temp = {
          id: ctg._id,
          label: ctg.categoryName,
          href: `${ROUTES.VENDOR.INDEX}${ctg.categorySlug}`,
          links: ctg?.subCategory?.slice(0, 5)?.map((item) => ({
            label: item.subCategoryName,
            href: `${ROUTES.VENDOR.INDEX}${item.subCategorySlug}`,
          })),
        };

        if (ctg?.subCategory?.length > 5) {
          temp.links.push({
            id: generateRandomKey(),
            label: "more...",
            href: `${ROUTES.VENDOR.INDEX}`,
          });
        }

        return temp;
      }),
    [vendorCategories]
  );

  const tags = useMemo(
    () =>
      tagsData.map((tag) => {
        const temp = {
          label: tag.tagLabel,
          href: `${ROUTES.GALLERY.INDEX}${tag.tagSlug}`,
          links: tag?.subTags?.slice(0, 3)?.map((subTag) => ({
            label: subTag.subTagLabel,
            href: `${ROUTES.GALLERY.INDEX}${subTag.subTagSlug}`,
          })),
        };

        if (tag?.subTags?.length > 5) {
          temp.links.push({
            id: generateRandomKey(),
            label: "more...",
            href: `${ROUTES.GALLERY.INDEX}`,
          });
        }
        return temp;
      }),
    [tagsData]
  );

  const weddingThemes = useMemo(() => {
    const temp = siteGlobals?.weddingThemes.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.WEDDING_TALES.INDEX}?weddingTheme=${item.categorySlug.slice(0)}`,
    }));
    if (siteGlobals?.weddingThemes?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.WEDDING_TALES.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.weddingThemes]);

  const weddingCultures = useMemo(() => {
    const temp = siteGlobals?.weddingCultures.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.WEDDING_TALES.INDEX}?weddingCulture=${item.categorySlug.slice(0)}`,
    }));
    if (siteGlobals?.weddingCultures?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.WEDDING_TALES.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.weddingCultures]);

  const blogCategories = useMemo(() => {
    const temp = siteGlobals?.blogCategories.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.BLOG.INDEX}${item.categorySlug}`,
    }));

    if (siteGlobals?.blogCategories?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.BLOG.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.blogCategories]);

  const trendingTags = useMemo(
    () =>
      siteGlobals?.trendingTags.slice(0, 5).map((item) => ({
        id: item._id,
        label: item.tagLabel,
        href: `${ROUTES.BLOG.INDEX}?tag=${item.tagSlug}`,
      })),
    [siteGlobals?.trendingTags]
  );

  const mainMenuItems = useMemo(
    () => [
      {
        label: "Venues",
        href: ROUTES.VENDOR.VENUES,
        items: [
          {
            label: "By Type",
            links: venues,
          },
          {
            label: "By States",
            links: states,
          },
          {
            label: "By Cities",
            links: cities,
          },
        ],
      },
      { label: "Vendors", href: ROUTES.VENDOR.INDEX, items: weddingVendors },
      { label: "Gallery", href: ROUTES.GALLERY.INDEX, items: tags },
      {
        label: "Wedding Tales",
        href: ROUTES.WEDDING_TALES.INDEX,
        items: [
          {
            label: "Latest Wedding Tales",
            imageCardData: {
              label: `${trendingWeddingTales?.groomName} & ${trendingWeddingTales?.brideName}`,
              imageSrc: transformImagePath(trendingWeddingTales?.banner),
              href: `${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${trendingWeddingTales?.slug}`,
            },
          },
          {
            label: "By Wedding Theme",
            href: ROUTES.WEDDING_TALES.INDEX,
            links: weddingThemes,
          },
          {
            label: "By Wedding Culture",
            href: ROUTES.WEDDING_TALES.INDEX,
            links: weddingCultures,
          },
        ],
      },
      {
        label: "Blogs",
        href: ROUTES.BLOG.INDEX,
        items: [
          {
            label: "Latest Blogs",
            imageCardData: {
              label: trendingBlog?.title || "",
              imageSrc: transformImagePath(trendingBlog?.banner),
              href: `${ROUTES.BLOG.BLOG_DETAILS}/${trendingBlog?.slug}`,
            },
          },
          {
            label: "By Blog Category",
            links: blogCategories,
          },
          {
            label: "By Trending Tags",
            links: trendingTags,
          },
        ],
      },
      {
        label: "Wedding Invites",
        href: ROUTES.INVITES.INDEX,
        items: [
          {
            label: "Wedding Invite Type",
            href: ROUTES.INVITES.INDEX,
            links: [
              { id: 1, label: "Video Template", href: ROUTES.INVITES.VIDEO_TEMPLATES },
              { id: 2, label: "Invitation Cards", href: ROUTES.INVITES.WEDDING_CARD },
              { id: 3, label: "Save the data template", href: ROUTES.INVITES.SAVE_THE_DATE },
            ],
          },
        ],
      },
    ],
    [
      blogCategories,
      cities,
      states,
      tags,
      trendingBlog?.banner,
      trendingBlog?.slug,
      trendingBlog?.title,
      trendingTags,
      trendingWeddingTales?.banner,
      trendingWeddingTales?.brideName,
      trendingWeddingTales?.groomName,
      trendingWeddingTales?.slug,
      venues,
      weddingCultures,
      weddingThemes,
      weddingVendors,
    ]
  );

  return mainMenuItems;
};
