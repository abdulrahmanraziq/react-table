import tableModal from "../models/table.js";
const getTableData = async (req, res) => {
  try {
    const {
      pageNo,
      limit,
      sortBy,
      order,
      search,
    } = req.query;
    const sortOrder = order === "asc" ? 1 : -1;
    const skip = (pageNo - 1) * limit;

    const filter = search ? { name: { $regex: search, $options: "i" } } : {};
    const items = await tableModal
      .find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip(Number(skip))
      .limit(Number(limit));

    const total = await tableModal.countDocuments(filter);
    res.status(200).send({
      message: "Table Data fetched successfully",
      items,
      total,
      page: Number(pageNo),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "Internal Server Error",
      error,
    });
  }
};

export default {
  getTableData,
};
