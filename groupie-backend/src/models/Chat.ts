import mongoose, { type ValidatorProps } from "mongoose";

//For private DMs
const chatSchema = new mongoose.Schema(
  {
    parties: {
      type: [mongoose.Types.ObjectId],
      length: 2,
      ref: "user",
      required: true,
    },
  },
  { timestamps: true }
);

const Chat = mongoose.model("chat", chatSchema);

export default Chat;
