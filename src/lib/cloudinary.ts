// src/lib/cloudinary.ts
export async function uploadToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "car_listing_unsigned"); // check this value in Cloudinary dashboard

  const res = await fetch("https://api.cloudinary.com/v1_1/dcmydb4cz/image/upload", {
    method: "POST",
    body: formData,
  });

  // Add this for debugging:
  const text = await res.text();
  try {
    const data = JSON.parse(text);
    if (!data.secure_url) throw new Error("No secure_url in Cloudinary response: " + text);
    return data.secure_url;
  } catch (e) {
    // log any error
    throw new Error("Cloudinary upload failed: " + text);
  }
}
