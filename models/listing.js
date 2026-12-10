const mongoose = require("mongoose");
const Schema = mongoose.Schema; // So that we do not need to write it again and agian;
const Review = require("./review.js");


const listingschema = Schema({
    title : {
        type : String,
        required : true
    },

    description : String,

    image: {  
        url: String,
        filename: String,
    },

    images: [
        {
            url: String,
            filename: String,
            room: {
                type: String,
                enum: ["exterior", "hall", "kitchen", "bedroom", "bathroom", "other"],
                default: "other",
            },
            label: String,
        },
    ],

    panoramaImages: [
        {
            url: String,
            filename: String,
            room: {
                type: String,
                enum: ["exterior", "hall", "kitchen", "bedroom", "bathroom"],
                required: true,
            },
            label: String,
        },
    ],

    price :{ 
    type : Number,
    required: true,
    min: 0
    },
    location : String,
    country : String,
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        },
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0],
    },
  },

  category: {
    type: String,
    enum: [
        "Trending",
        "Room",
        "Iconic cities",
        "Mountains",
        "Castles",
        "Amazing Pools",
        "Camping",
        "Farms",
        "Arctic",
        "Domes"
    ]
}
});

listingschema.post("findOneAndDelete", async(listing)=>{
    if(listing){
     await Review.deleteMany({_id : {$in: listing.reviews}});
    };
});




const Listing = new mongoose.model("Listing", listingschema);
module.exports = Listing;