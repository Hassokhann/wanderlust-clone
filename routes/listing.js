const express = require("express");
const router = express.Router();
const { isLoggedIn, isOwner } = require("../middleware");

const listingController = require("../controllers/listing");

router
  .route("/")
  // INDEX Route
  .get(listingController.index)
  // CREATE Route
  .post(isLoggedIn, listingController.createListing);

// NEW Route (static, must come before dynamic routes)
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  // SHOW Route
  .get(listingController.showListing)
  // UPDATE Route
  .put(isLoggedIn, listingController.updateListing)
  // DELETE Route
  .delete(isLoggedIn, isOwner, listingController.deleteListing);

// EDIT Route
router.get("/:id/edit", isLoggedIn, isOwner, listingController.editListing);

module.exports = router;
