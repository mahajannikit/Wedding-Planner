import { CATEGORY_TYPE } from "@src/lib/constants/commonCategory.constants";
import { filterOutVendorPortfolio } from "@src/utils/commonFn";
import { apiEndPoints, methodType } from "../apiEndpoints";
import { sendRequest } from "../apiHandler";
import ErrorService from "../errorService";

const normalizeCollectionResponse = (res) => {
  if (Array.isArray(res)) {
    if (res[0] && Array.isArray(res[0].data)) {
      return res[0].data;
    }
    return res;
  }

  if (res?.data && Array.isArray(res.data)) {
    return res.data;
  }

  if (Array.isArray(res?.result)) {
    return res.result;
  }

  return [];
};

export const getSiteGlobalAPI = async () => {
  try {
    // const responses = await Promise.all([
    //   sendRequest({
    //     url: apiEndPoints.getVendorCategories,
    //     body: {
    //       isActive: true,
    //       sortOn: "createdAt",
    //       sort: 1,
    //     },
    //     auth: false,
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getStates,
    //     auth: false,
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getCities,
    //     auth: false,
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getAllTags,
    //     auth: false,
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getCommonCategories,
    //     auth: false,
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getAllBlogs,
    //     body: {
    //       limit: 4,
    //       page: 1,
    //       sortOn: "views",
    //     },
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getAllTagsUngrouped,
    //     body: {
    //       limit: 10,
    //       page: 1,
    //       sortOn: "views",
    //     },
    //   }),
    //   sendRequest({
    //     url: apiEndPoints.getAllWeddingTales,
    //     method: methodType.POST,
    //     params: {
    //       limit: 4,
    //       page: 1,
    //       sortOn: "views",
    //     },
    //   }),
    // ]);

    const response = await sendRequest({
      url: apiEndPoints.siteGlobal,
      method: methodType.POST,
      body: {
        blogsParams: {
          limit: 4,
          page: 1,
          sortOn: "views",
        },
        weddingTalesParams: {
          limit: 4,
          page: 1,
          sortOn: "views",
        },
        tagsUngroupedParams: {
          limit: 10,
          page: 1,
          sortOn: "views",
        },
        vendorCategoryParams: {
          isActive: true,
          sortOn: "createdAt",
          sort: 1,
        },
      },
    });

    // const hasError = response?result.some((res) => res.code === false);

    if (!response.code) {
      // const errorResponse = response.find((res) => res.code === false);
      return response;
    }

    const [
      vendorCategories,
      states,
      cities,
      tags,
      commonCategories,
      trendingBlogs,
      trendingTags,
      trendingWeddingTales,
    ] = response.result.map((res) => normalizeCollectionResponse(res));

    return {
      code: true,
      result: {
        vendorCategories,
        states,
        cities,
        tags,
        blogCategories: commonCategories?.filter(
          (item) => item.categoryType === CATEGORY_TYPE.BLOG_CATEGORY
        ),
        weddingThemes: commonCategories?.filter(
          (item) => item.categoryType === CATEGORY_TYPE.WEDDING_THEME
        ),
        weddingCultures: commonCategories?.filter(
          (item) => item.categoryType === CATEGORY_TYPE.WEDDING_CULTURE
        ),
        trendingBlogs,
        trendingTags,
        trendingWeddingTales,
      },
    };
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};

export const getVendorAllDataAPI = async ({ userId, vendorCategoryId }) => {
  try {
    const responses = await Promise.all([
      sendRequest({
        url: apiEndPoints.getAllQuestions,
        method: methodType.POST,
        body: {
          vendorCategoryId,
        },
        params: {
          sort: 1,
        },
      }),
      sendRequest({
        url: apiEndPoints.getVendorPortfolio,
        body: {
          sourceId: userId,
        },
      }),
    ]);

    const hasError = responses.some((response) => response.code === false);

    if (hasError) {
      const errorResponse = responses.find((response) => response.code === false);
      return errorResponse;
    }

    const [questions, portfolio] = responses.map((response) => {
      if (response?.result?.data) {
        return response.result.data || [];
      }
      return response.result || [];
    });

    const { allPhotos, photosByAlbum, videos, allAssets } = filterOutVendorPortfolio(portfolio);

    return {
      code: true,
      result: {
        questions,
        portfolio: {
          allAssets: allAssets || [],
          allPhotos,
          photosByAlbum,
          videos,
        },
      },
    };
  } catch (error) {
    return ErrorService.handleSeverError(error);
  }
};
