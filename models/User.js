const mongoose = require("mongoose");

const cityRegex = /^[A-Za-z\s]+$/;                 // alphabets + spaces only
const zipRegex = /^\d{5}-\d{4}$/;                  // 12345-1234
const phoneRegex = /^\d-\d{3}-\d{3}-\d{4}$/;        // 1-123-123-1234

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const geoSchema = new mongoose.Schema(
  {
    lat: { type: String, required: [true, "lat is required"] },
    lng: { type: String, required: [true, "lng is required"] },
  },
  { _id: false }
);

const addressSchema = new mongoose.Schema(
  {
    street: { type: String, required: [true, "street is required"] },
    suite: { type: String, required: [true, "suite is required"] },
    city: {
      type: String,
      required: [true, "city is required"],
      trim: true,
      match: [cityRegex, "city must contain only alphabets and spaces"],
    },
    zipcode: {
      type: String,
      required: [true, "zipcode is required"],
      match: [zipRegex, "zipcode must be in format 12345-1234"],
    },
    geo: { type: geoSchema, required: [true, "geo is required"] },
  },
  { _id: false }
);

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "company.name is required"] },
    catchPhrase: { type: String, required: [true, "company.catchPhrase is required"] },
    bs: { type: String, required: [true, "company.bs is required"] },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    // Matches UsersData.json :contentReference[oaicite:1]{index=1}
    name: { type: String, required: [true, "name is required"], trim: true },

    username: {
      type: String,
      required: [true, "username is required"],
      trim: true,
      minlength: [4, "username must be at least 4 characters"],
      maxlength: [100, "username must be at most 100 characters"],
    },

    email: {
      type: String,
      required: [true, "email is required"],
      trim: true,
      lowercase: true,
      unique: true, // creates unique index
      match: [/^\S+@\S+\.\S+$/, "email must be a valid email address"],
    },

    address: { type: addressSchema, required: [true, "address is required"] },

    phone: {
      type: String,
      required: [true, "phone is required"],
      match: [phoneRegex, "phone must be in format 1-123-123-1234"],
    },

    website: {
      type: String,
      required: [true, "website is required"],
      validate: {
        validator: isValidHttpUrl,
        message: "website must be a valid URL starting with http or https",
      },
    },

    company: { type: companySchema, required: [true, "company is required"] },
  },
  { timestamps: true }
);


module.exports = mongoose.model("User", userSchema);
