import viewModel from "../mongoDB/models/viewsModel";

export async function createView(viewData) {
  const data = await viewModel.findOneAndUpdate(
    viewData,
    { $inc: { views: 1 } },
    { new: true, upsert: true }
  );
  return data;
}

export async function getViewData(query) {
  const [data] = viewModel.aggregate(query);
  return data;
}
