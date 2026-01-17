import mongoose, { type ValidatorProps } from "mongoose";

/*
User Schema:
The username must be unique and is required
must letters numbers underscores and periods. letter case is ignored
*/
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      maxLength: 15,
      minLength: 4,
      lowercase: true,
      unique: true,
      required: true,
      validate: {
        validator: (v: string) => /^[a-zA-Z0-9_.]+$/.test(v),
        message: (props: ValidatorProps) =>
          `${props.value} is not a valid username`,
      },
    },

    fullname: {
      type: String,
      required: true,
      validate: {
        validator: (v: string) => /^[a-zA-Z0-9 ]+$/.test(v),
        message: (props: ValidatorProps) =>
          `${props.value} is not a valid name`,
      },
    },

    email: {
      type: String,
      required: true,
      validate: {
        validator: (v: string) =>
          /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v),
        message: (props: ValidatorProps) =>
          `${props.value} is not a valid email address`,
      },
    },

    password: {
      type: String,
      required: true,
    },

    friends: {
      type: [mongoose.Types.ObjectId],
      ref: "user",
    },

    groups: {
      type: [mongoose.Types.ObjectId],
      ref: "groups",
    },

    role: {
      type: String,
      enum: ["regular", "admin"],
      default: "regular",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("user", userSchema);

export default User;
