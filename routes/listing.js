const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js"); 
const { populate } = require("../models/review.js");
const listingControllers = require("../controllers/listings");
const multer  = require('multer'); //Multer is a node.js middleware for handling multipart/form-data, which is primarily used for uploading files. It is written on top of busboy for maximum efficiency.
const {storage} = require("../cloudConfig.js");
const upload = multer({storage}); //NOTE: Multer will not process any form which is not multipart (multipart/form-data).

const listingUpload = upload.fields([
    { name: "exteriorImages", maxCount: 5 },
    { name: "hallImages", maxCount: 5 },
    { name: "kitchenImages", maxCount: 5 },
    { name: "bedroomImages", maxCount: 5 },
    { name: "bathroomImages", maxCount: 5 },
    { name: "exteriorPano", maxCount: 1 },
    { name: "hallPano", maxCount: 1 },
    { name: "kitchenPano", maxCount: 1 },
    { name: "bedroomPano", maxCount: 1 },
    { name: "bathroomPano", maxCount: 1 },
]);

router.route("/") //router.route() is used in Express to handle multiple HTTP methods for the same route path in a cleaner way.
.get(wrapAsync(listingControllers.index))//  (Index route) => Get req to get all the data on page:
.post( // Create new route
    isLoggedIn,
    listingUpload,
    validateListing, // We add this method as a middle here;
    wrapAsync(listingControllers.createListings));

    // New Routes;
router.get("/new", isLoggedIn, listingControllers.renderNewForm);

router.route("/:id")
.get(wrapAsync(listingControllers.showListings))// Show Routes;
.put(// Update route:
    isLoggedIn,
    isOwner,
    listingUpload,
    validateListing,//This validate listing is a Joi validation middleware for server side validation;
     wrapAsync(listingControllers.updateListing))
.delete(isLoggedIn, // Delete route;
    isOwner,
    wrapAsync(listingControllers.destroyListing));

// Edit route;
router.get("/:id/edit",
    isLoggedIn, 
    isOwner,
    wrapAsync(listingControllers.renderEditForm));

module.exports = router;