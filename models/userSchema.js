const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true, // include virtuals
      versionKey: false, // remove __v
      transform: (_, ret) => {
        ret.id = ret._id; // add id
        delete ret._id; // remove _id
        return ret;
      },
    },
  }
);

module.exports = mongoose.model("User", UserSchema);
