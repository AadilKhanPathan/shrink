import shortid from "shortid";

export async function handleGenerateShortId(req, res) {
  return res.json({
    url: shortid.generate(),
  });

}
