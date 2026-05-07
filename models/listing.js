const mongoose = require("mongoose")
const Schema = mongoose.Schema

const listingSchema = new Schema({
    title : {
        type: String,
        required:true,
    },
    description: String,
    image:{
        type:String,
        set: (v) =>
            v === ""
                ? "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
                : v,
    },
    price:Number,
    location : String,
    country : String,
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports=Listing;