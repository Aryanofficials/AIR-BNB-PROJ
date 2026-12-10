const Listing = require("../models/listing");
const { cloudinary } = require("../cloudConfig.js");

const ROOM_SECTIONS = [
    { key: "exterior", label: "Exterior & Surrounding", imageField: "exteriorImages", panoField: "exteriorPano" },
    { key: "hall", label: "Hall / Living Room", imageField: "hallImages", panoField: "hallPano" },
    { key: "kitchen", label: "Kitchen", imageField: "kitchenImages", panoField: "kitchenPano" },
    { key: "bedroom", label: "Bedroom", imageField: "bedroomImages", panoField: "bedroomPano" },
    { key: "bathroom", label: "Bathroom", imageField: "bathroomImages", panoField: "bathroomPano" },
];

const ROOM_ORDER_MAP = ROOM_SECTIONS.reduce((acc, sec, idx) => {
    acc[sec.key] = idx;
    return acc;
}, {});

function extractRoomImages(files) {
    if (!files) return [];
    const collected = [];
    for (const sec of ROOM_SECTIONS) {
        const uploaded = files[sec.imageField] || [];
        for (const f of uploaded) {
            collected.push({
                url: f.path,
                filename: f.filename,
                room: sec.key,
                label: sec.label,
            });
        }
    }
    return collected;
}

function extractRoomPanoramas(files) {
    if (!files) return [];
    const collected = [];
    for (const sec of ROOM_SECTIONS) {
        const uploaded = files[sec.panoField] || [];
        for (const f of uploaded) {
            collected.push({
                url: f.path,
                filename: f.filename,
                room: sec.key,
                label: sec.label,
            });
        }
    }
    return collected;
}

function sortByRoomOrder(items) {
    return items.sort((a, b) => {
        const orderA = ROOM_ORDER_MAP[a.room] ?? 99;
        const orderB = ROOM_ORDER_MAP[b.room] ?? 99;
        return orderA - orderB;
    });
}

async function deleteFromCloudinary(filename) {
    if (!filename || filename === "default-image" || filename === "listingimage") return;
    try {
        await cloudinary.uploader.destroy(filename);
    } catch (err) {
        console.log("Cloudinary delete warning:", err.message);
    }
}

// Index route;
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

let images = extractRoomImages(req.files);
if(images.length === 0){
    images = [defaultImage];
}
const panoramaImages = extractRoomPanoramas(req.files);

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
newListing.panoramaImages = panoramaImages;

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
        url: img.url.replace("/upload", "/upload/h_300,w_250"),
        filename: img.filename,
        room: img.room || "other",
        label: img.label || ""
    }));
    const originalPanoramas = (listing.panoramaImages || []).map((pano) => ({
        url: pano.url.replace("/upload", "/upload/h_180,w_320"),
        filename: pano.filename,
        room: pano.room,
        label: pano.label
    }));
    res.render("listings/edit.ejs", {listing, originalImages, originalPanoramas});
};

module.exports.updateListing = async(req, res)=>{
    let {id} = req.params;
   let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing}, { new: true });

   if((!listing.images || listing.images.length === 0) && listing.image && listing.image.url){
       listing.images = [{ url: listing.image.url, filename: listing.image.filename, room: "other" }];
   }

   const newImages = extractRoomImages(req.files);
   if(newImages.length > 0){
       listing.images.push(...newImages);
       listing.images = sortByRoomOrder(listing.images);
   }

   if(req.body.deleteImages && req.body.deleteImages.length > 0){
       const deleteList = Array.isArray(req.body.deleteImages)
           ? req.body.deleteImages
           : [req.body.deleteImages];
       for(let filename of deleteList){
           await deleteFromCloudinary(filename);
       }
       listing.images = listing.images.filter((img) => !deleteList.includes(img.filename));
   }

   if(!listing.panoramaImages){
       listing.panoramaImages = [];
   }

   if(req.body.deletePanoramas && req.body.deletePanoramas.length > 0){
       const deletePanoList = Array.isArray(req.body.deletePanoramas)
           ? req.body.deletePanoramas
           : [req.body.deletePanoramas];
       for(let filename of deletePanoList){
           await deleteFromCloudinary(filename);
       }
       listing.panoramaImages = listing.panoramaImages.filter((p) => !deletePanoList.includes(p.filename));
   }

   const newPanoramas = extractRoomPanoramas(req.files);
   if(newPanoramas.length > 0){
       for(const pano of newPanoramas){
           const existingIdx = listing.panoramaImages.findIndex((p) => p.room === pano.room);
           if(existingIdx !== -1){
               await deleteFromCloudinary(listing.panoramaImages[existingIdx].filename);
               listing.panoramaImages[existingIdx] = pano;
           } else {
               listing.panoramaImages.push(pano);
           }
       }
       listing.panoramaImages = sortByRoomOrder(listing.panoramaImages);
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