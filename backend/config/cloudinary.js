
import { v2 as cloudinary } from "cloudinary";
import "dotenv/config";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

console.log("Cloudinary config check:", {
  cloudNameLoaded: !!cloudName,
  apiKeyLoaded: !!apiKey,
  apiSecretLoaded: !!apiSecret,
});

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});


console.log("Cloudinary details:", {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
  apiKeyLast4: process.env.CLOUDINARY_API_KEY?.trim().slice(-4),
  secretLength: process.env.CLOUDINARY_API_SECRET?.trim().length,
});
export default cloudinary;
