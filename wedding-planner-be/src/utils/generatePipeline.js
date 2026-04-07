export function generateAggregationPipeline(
  queryParams,
  query,
  sortOn = "createdAt",
  hidePasswordField = false,
  additionalSortOn = {}
) {
  let pipeline = query;

  const skip =
    ((parseInt(queryParams?.page, 10) || 1) - 1) *
    (parseInt(queryParams?.limit, 10) || 10);

  // Prepare the 'data' array for the $facet stage
  const dataPipeline = [
    {
      $sort: {
        [sortOn]: parseInt(queryParams?.sort, 10) || -1,
        ...additionalSortOn,
      },
    },
    { $skip: skip },
  ];

  // Conditionally add the $limit stage if 'limit' is provided
  if (queryParams?.limit) {
    dataPipeline.push({ $limit: parseInt(queryParams.limit, 10) });
  }

  if (hidePasswordField) {
    dataPipeline.push({
      $project: {
        password: 0,
        vendorData: {
          password: 0,
        },
        vendor: {
          password: 0,
        },
        taggedVendorData: {
          password: 0,
        },
        usersData: {
          password: 0,
        },
        user: {
          password: 0,
        },
      },
    });
  }

  // Concatenate the initial pipeline with the $facet and $addFields stages
  pipeline = pipeline.concat([
    {
      $facet: {
        data: dataPipeline,
        totalCount: [{ $count: "count" }],
      },
    },
    {
      $addFields: {
        totalCount: { $arrayElemAt: ["$totalCount.count", 0] },
      },
    },
  ]);
  return pipeline;
}
