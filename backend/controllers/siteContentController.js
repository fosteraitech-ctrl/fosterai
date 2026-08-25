import { SiteContent } from "../model/index.js";

export const getSiteContent = async (req, res) => {
  try {
    const { key } = req.params;
    const record = await SiteContent.findByPk(key);
    res.status(200).json({ key, data: record?.data || {} });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch site content", error });
  }
};

export const upsertSiteContent = async (req, res) => {
  try {
    const { key } = req.params;
    const data = req.body || {};
    const [record] = await SiteContent.upsert({ key, data });
    res.status(200).json({ message: "Site content saved", key, data: record.data });
  } catch (error) {
    res.status(500).json({ message: "Failed to save site content", error });
  }
};
