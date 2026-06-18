const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    type: {
      filename: {
        type: String,
        default: "listingimage",
      },
      url: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      },
    },
     // ⭐ 
  },
  price: {
    type: Number,
    min: 0,
  },
  location: String,
  country: String,
  reviews:[
    {
      type: Schema.Types.ObjectId,
      ref:"Review", 
    },
  ],
  owner:{
      type: Schema.Types.ObjectId,
      ref:"User", 
    },
  
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
