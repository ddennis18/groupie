import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Types.ObjectId,
      ref: "user",
      required: true,
    },

    content: {
      type: String,
      minLength: 1,
      maxLength: 1000,
      required: true,
    },

    replying: {
      type: mongoose.Types.ObjectId,
      ref: "message",
    },

    /* NOTE: This is probably a bad choice what im doing taking leverage of the flexibility
    that Mongodb gives. I do not want to make separate collections for group messages and
    chat messages. so I use one where there is an optional chat ore group property */
    chat: {
      type: mongoose.Types.ObjectId,
      ref: "chat",
    },

    group: {
      type: mongoose.Types.ObjectId,
      ref: "group",
    },
  },
  { timestamps: true }
);

const Message = mongoose.model("message", messageSchema);

export default Message;
