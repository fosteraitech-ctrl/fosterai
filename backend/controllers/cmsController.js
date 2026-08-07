import { CmsItem } from '../model/index.js';
const REVIEW_DOMAINS = ['AI/ML', 'Data Analytics', 'MERN Stack', 'AWS DevOps'];

const countWords = (text = '') =>
  String(text)
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

const parseMeta = (value) => {
  if (!value) return {};
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
};

export const getCmsItemsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const items = await CmsItem.findAll({
      where: { type, isActive: true },
      order: [['sortOrder', 'ASC'], ['createdAt', 'DESC']],
    });
    res.status(200).json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch CMS items', error });
  }
};

export const getAllCmsItems = async (_req, res) => {
  try {
    const items = await CmsItem.findAll({ order: [['type', 'ASC'], ['sortOrder', 'ASC'], ['createdAt', 'DESC']] });
    res.status(200).json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch CMS items', error });
  }
};

export const createCmsItem = async (req, res) => {
  try {
    const { type, title, subtitle, description, link, category, sortOrder, isActive, meta } = req.body;

    if (!type || !title) {
      return res.status(400).json({ message: 'Type and title are required' });
    }

    if (type === 'reviews') {
      if (!subtitle || !category || !description) {
        return res.status(400).json({ message: 'Student name, college, domain, and review message are required' });
      }
      if (!REVIEW_DOMAINS.includes(category)) {
        return res.status(400).json({ message: 'Invalid internship domain selected' });
      }
      if (countWords(description) > 70) {
        return res.status(400).json({ message: 'Review message must be 70 words or fewer' });
      }
    }

    const item = await CmsItem.create({
      type,
      title,
      subtitle,
      description,
      link,
      category,
      sortOrder: Number(sortOrder || 0),
      isActive: isActive === 'false' ? false : Boolean(isActive ?? true),
      image: req.file ? `/uploads/cms/${req.file.filename}` : null,
      meta: parseMeta(meta),
    });

    res.status(201).json({ message: 'CMS item created', item });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create CMS item', error });
  }
};

export const updateCmsItem = async (req, res) => {
  try {
    const item = await CmsItem.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'CMS item not found' });
    }

    const { title, subtitle, description, link, category, sortOrder, isActive, meta } = req.body;

    const nextType = item.type;
    const nextSubtitle = subtitle ?? item.subtitle;
    const nextCategory = category ?? item.category;
    const nextDescription = description ?? item.description;
    if (nextType === 'reviews') {
      if (!nextSubtitle || !nextCategory || !nextDescription) {
        return res.status(400).json({ message: 'Student name, college, domain, and review message are required' });
      }
      if (!REVIEW_DOMAINS.includes(nextCategory)) {
        return res.status(400).json({ message: 'Invalid internship domain selected' });
      }
      if (countWords(nextDescription) > 70) {
        return res.status(400).json({ message: 'Review message must be 70 words or fewer' });
      }
    }

    await item.update({
      title: title ?? item.title,
      subtitle: subtitle ?? item.subtitle,
      description: description ?? item.description,
      link: link ?? item.link,
      category: category ?? item.category,
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : item.sortOrder,
      isActive: isActive !== undefined ? (isActive === 'false' ? false : Boolean(isActive)) : item.isActive,
      image: req.file ? `/uploads/cms/${req.file.filename}` : item.image,
      meta: meta !== undefined ? parseMeta(meta) : item.meta,
    });

    res.status(200).json({ message: 'CMS item updated', item });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update CMS item', error });
  }
};

export const deleteCmsItem = async (req, res) => {
  try {
    const item = await CmsItem.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'CMS item not found' });
    }

    await item.destroy();
    res.status(200).json({ message: 'CMS item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete CMS item', error });
  }
};
