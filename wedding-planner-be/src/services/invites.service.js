const InviteModel = require("../mongoDB/models/inviteModel");

export async function getWeddingInvites(query) {
  const [data] = await InviteModel.aggregate(query);
  return data;
}

export async function createWeddingInvite(inviteData, session) {
  const finalData = new InviteModel(inviteData);
  const result = finalData.save({ session });
  return result;
}

export async function deleteWeddingInvite(inviteId) {
  return InviteModel.findByIdAndDelete(inviteId);
}
export async function checkInviteService(reqData) {
  return InviteModel.findOne(reqData);
}

export async function updateWeddingInvite(inviteId, updatedInviteData) {
  return InviteModel.findByIdAndUpdate(
    inviteId,
    {
      $set: updatedInviteData,
    },
    { new: true }
  );
}
export async function updateInviteView(_id) {
  return InviteModel.findOneAndUpdate(
    _id,
    { $inc: { views: 1 } },
    {
      new: true,
    }
  );
}
