const axios = require("axios");

async function uploadJsonToPinata(json) {
  const jwt = process.env.PINATA_JWT;
  if (!jwt) throw new Error("PINATA_JWT is missing");

  const res = await axios.post(
    "https://api.pinata.cloud/pinning/pinJSONToIPFS",
    json,
    {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json"
      }
    }
  );

  return res.data.IpfsHash;
}

module.exports = { uploadJsonToPinata };
