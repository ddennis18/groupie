import mongoose, { type ValidatorProps } from "mongoose";

/*
  rolesWhoCanSend: whether only admins can send messages
  blockedFromSending: certain users who are members cannot send

  rolesWhoCanAdd: whether only admins can add ppl
  blockedFromJoining: certain ppl who are not members c
*/
const groupSettingsSchema = new mongoose.Schema({
  rolesWhoCanSend: {
    type: String,
    enum: ["groupAdmin", "all"],
    default: "all",
  },

  blockedFromSending: {
    type: [mongoose.Types.ObjectId],
    ref: "user",
  },

  rolesWhoCanAdd: {
    type: String,
    enum: ["groupAdmin", "all"],
    default: "groupAdmin",
  },

  blockedFromJoining: {
    type: [mongoose.Types.ObjectId],
    ref: "user",
  },

  canJoinFromLink: {
    type: Boolean,
    default: true,
  },

  visibility: {
    type: String,
    enum: ["public", "private"],
    default: "private",
  },
});

const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minLength: 4,
      lowercase: true,
      required: true,
    },

    owner: {
      type: mongoose.Types.ObjectId,
      ref: "user",
      required: true,
    },

    admins: {
      type: [mongoose.Types.ObjectId],
      ref: "user",
      required: true,
    },

    members: {
      type: [mongoose.Types.ObjectId],
      ref: "user",
    },

    settings: {
      type: groupSettingsSchema,
      required: true,
    },
  },
  { timestamps: true }
);

const Group = mongoose.model("group", groupSchema);

export default Group;
