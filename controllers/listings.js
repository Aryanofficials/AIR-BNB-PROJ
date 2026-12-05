const Listing = require("../models/listing");
const { cloudinary } = require("../cloudConfig.js");

// Index route;
// Index route
module.exports.index = async (req, res) => {
    let { search, category } = req.query;

    let allListings;

    if (category) {
        allListings = await Listing.find({
            category: category
        });
    } 
    else if (search) {
        allListings = await Listing.find({
            location: {
                $regex: search,
                $options: "i"
            }
        });
    } 
    else {
        allListings = await Listing.find({});
    }

    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm =  (req,res)=>{
    res.render("listings/new.ejs");
};

module.exports.showListings =  async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({path: "reviews", //Here to populate author we pass an object in which our first paremeter is path parameter (path: "reviews") it means we want to populate reviews with our listing
        populate:{ //And for every individual review we want author in path. So, that was why we use nested populate here.
            path:"author",
        },
    })
    .populate("owner");
    if(!listing){
    req.flash("error", "The listing you requested was deleted!");
    return res.redirect("/listings");
    }
    
  res.render("listings/show.ejs", {
    listing,
    mapToken: process.env.MAP_TOKEN,
  });
};

module.exports.createListings = async (req,res)=>{
// let url = req.file.path; //here we extract url from req.file.path;
// let filename = req.file.filename; //here we extract url from req.file.filename;
//   let {title, description, price, location, country} = body.params; // We can also write an alternative of this which more compact to write in which we accessing the Listing obj which we created inside name field inside new.ejs;
const defaultImage = {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrNvUtoax4idRkGcNKJdgRUO2SyO8bBD6FcJo_WQ-ZqUiYhmzVr5b8ZFc&s=10",
    filename: "default-image"
};

let images = [];
if(req.files && req.files.length > 0){
    images = req.files.map((f) => ({ url: f.path, filename: f.filename }));
} else {
    images = [defaultImage];
}
const location = req.body.listing.location;
const response = await axios.get(
  `https://api.maptiler.com/geocoding/${location}.json?key=${process.env.MAP_TOKEN}`
);
if(response.data.features.length === 0){
   req.flash("error", "Invalid location");
   return res.redirect("/listings/new");
}
const coordinates = response.data.features[0].center;

const newListing = new Listing(req.body.listing);

newListing.geometry = {
    type: "Point",
    coordinates: coordinates,
  };

newListing.owner = req.user._id;// Because we know that passpost stores the user related information inside the req.user and inside that we have an _id value where we have the information about our current user:
newListing.images = images;
newListing.image = images[0];

await newListing.save();
req.flash("success", "New Listing Created!");
res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res)=>{
    let {id} = req.params;  // Here we write these two lines because we also want to print the current data on form when we rendered to :id/edit
    const listing = await Listing.findById(id);
    if(!listing){
    req.flash("error", "The listing you requested was deleted!");
    return res.redirect("/listings");
    }
    const existingImages = (listing.images && listing.images.length > 0)
        ? listing.images
        : (listing.image && listing.image.url ? [listing.image] : []);
    const originalImages = existingImages.map((img) => ({
        url: img.url.replace("/upload", "/upload/h_150,w_200"),
        filename: img.filename
    }));
    res.render("listings/edit.ejs", {listing, originalImages});
};

module.exports.updateListing = async(req, res)=>{
    let {id} = req.params;
   let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing}, { new: true });

   if((!listing.images || listing.images.length === 0) && listing.image && listing.image.url){
       listing.images = [{ url: listing.image.url, filename: listing.image.filename }];
   }

   if(req.files && req.files.length > 0){
       const newImages = req.files.map((f) => ({ url: f.path, filename: f.filename }));
       listing.images.push(...newImages);
   }

   if(req.body.deleteImages && req.body.deleteImages.length > 0){
       const deleteList = Array.isArray(req.body.deleteImages)
           ? req.body.deleteImages
           : [req.body.deleteImages];
       for(let filename of deleteList){
           if(filename && filename !== "default-image" && filename !== "listingimage"){
               try {
                   await cloudinary.uploader.destroy(filename);
               } catch (err) {
                   console.log("Cloudinary delete warning:", err.message);
               }
           }
       }
       listing.images = listing.images.filter((img) => !deleteList.includes(img.filename));
   }

   if(listing.images.length > 0){
       listing.image = listing.images[0];
   } else {
       const defaultImage = {
           url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrNvUtoax4idRkGcNKJdgRUO2SyO8bBD6FcJo_WQ-ZqUiYhmzVr5b8ZFc&s=10",
           filename: "default-image"
       };
       listing.images = [defaultImage];
       listing.image = defaultImage;
   }

   await listing.save();
req.flash("success", "Listing Updated!"); 
res.redirect(`/listings/${id}`);
};

module.exports.destroyListing =  async(req,res)=>{
   let {id} = req.params;
   let deletedListing = await Listing.findByIdAndDelete(id); // await works ONLY with: Functions that return a Promise
   console.log(deletedListing);
   req.flash("success", "Listing Deleted!");
   res.redirect("/listings");
};


const axios = require("axios"); 

module.exports.createListing = async (req, res) => {
  const { location, country } = req.body.listing;

  // Geocode the location using MapTiler API
  const geoRes = await axios.get(
    `https://api.maptiler.com/geocoding/${encodeURIComponent(location + ", " + country)}.json?key=${process.env.MAP_TOKEN}`
  );

  const coords = geoRes.data.features[0]?.geometry?.coordinates || [0, 0];

  const newListing = new Listing({
    ...req.body.listing,
    owner: req.user._id,
    geometry: {
      type: "Point",
      coordinates: coords,  // [lng, lat] from MapTiler
    },
  });

  await newListing.save();
  req.flash("success", "New listing created!");
  res.redirect("/listings");
};