import { ImageKit } from "@imagekit/nodejs";

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_KEY,
});
async function uploadFile(file) {
  const result = await imagekit.files.upload({
    file: file.buffer.toString("base64"),
    fileName: file.originalname,
    folder: "document",
  });
 
  return result;
}

export default uploadFile;
