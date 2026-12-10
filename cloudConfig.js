const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({ // Storage is like when we store files on Google drive then we amkw some folder and then stores files in it somilarly like that here we tell tell server that all the images are stores inside wanderlust_DEV folder which we store inside storage variable on cloudinary!
  cloudinary: cloudinary,
  params: {
    folder: 'wanderlust_DEV',
    allowedFormat: ["jpg", "png", "jpeg"]
  },
});

module.exports = {
    cloudinary,
    storage
};