const imageKit = require("imagekit");

const client = new imageKit({
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(buffer, originalname) {

    const base64 = buffer.toString("base64");

    const result = await client.upload({
        file: base64,
        fileName: originalname || `post-${Date.now()}.jpg`,
        folder: "posts",
        useUniqueFileName: true,
    });

    return result;
}

module.exports = uploadFile;