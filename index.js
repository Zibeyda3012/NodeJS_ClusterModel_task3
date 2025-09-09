import { error } from "console";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const fileName = fileURLToPath(import.meta.url);
const dirName = path.dirname(fileName);

const app = express();
const myFile = path.join(dirName, "url.json");

app.use(express.json());

const readUrls = async () => {
  try {
    if (fs.existsSync(myFile)) {
      const data = fs.readFile(myFile, "utf8");
      return JSON.parse(data);
    } else throw new Error("File doesn't exist");
  } catch (error) {
    throw new Error(`Failed to read URLs: ${error.message}`);
  }
};

const writeUrls = async (urls) => {
  try {
    await fs.writeFile(myFile, JSON.stringify(urls, null, 2));
  } catch (error) {
    throw new Error(`Failed to write data to file: ${error.message}`);
  }
};

app.post("/shortenURL", async (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl)
    return res.status(400).json({ error: "longUrl doesn't exist in body" });

  let shortUrl;

  const urls = await readUrls();

  do {
    shortUrl = Math.random().toString(36).substring(2, 8);
  } while (urls[shortUrl]);

  urls[shortUrl] = longUrl;
  writeUrls(urls);

  res.json({
    original_url:longUrl,
    short_url:`http://localhost:3000/${shortUrl}`,
    short_code: shortUrl
  });

});


app.get("/:shortUrl",asnyc(req,res) => {
  const {shortUrl} = req.params


}

)