const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
  const shortId = shortid();
  const body = req.body;
  if (!body.url) {
    return res.status(400).json({ msg: "url is required" });
  }

  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitHistory: [],
    createdBy:req.user._id
  });
  return res.render('home',{
    id:shortId
  })
  
}
async function handleUpdateAndGetUrl(req, res) {
  const shortId = req.params.shortId;
  

  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true }
  );

  if (!entry) {
    return res.status(404).json({ msg: "Short URL not found" });
  }
  res.redirect(entry.redirectURL);
}

async function handleGetAnalytics(req,res){
  const shortId=req.params.shortId;

  const result=await URL.findOne({
    shortId:shortId
  })

  return res.json({
    totalClicks:result.visitHistory.length,
    analytics:result.visitHistory
  })
}

module.exports = {
  handleGenerateNewShortURL,
  handleUpdateAndGetUrl,
  handleGetAnalytics
};
