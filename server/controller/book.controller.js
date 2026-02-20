const { Book } = require("../model/book.model");


const handlebookstorecontroller = async (req, res) => {
  try {
    const body = req.body;
    if (!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice) {
      return res.status(400).json({
        message: "All fields are required",
        Success: false,
      });
    }

    const bookAdd = await Book.create(body);

    return res.status(201).json({
      Success: true,
      message: "Book added successfully",
      data: bookAdd,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message,
      Success: false,
    });
  }
};


const handlebooklistscontroller = async (req, res) => {
  try {
    const bookList = await Book.find({});
    return res.status(200).json({
      Message: "All books fetched",
      Success: true,
      TotalCount: bookList.length,
      BookList: bookList,
    });
  } catch (error) {
    return res.status(500).json({
      Message: error.message,
      Success: false,
    });
  }
};


const handlebookupdatecontroller = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedBook = await Book.findByIdAndUpdate(id, updates, { new: true });

    if (!updatedBook) {
      return res.status(404).json({
        Success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      Success: true,
      message: "Book updated successfully",
      data: updatedBook,
    });
  } catch (error) {
    return res.status(500).json({
      Success: false,
      message: error.message,
    });
  }
};


const handlebookdeletecontroller = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({
        Success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      Success: true,
      message: "Book deleted successfully",
      data: deletedBook,
    });
  } catch (error) {
    return res.status(500).json({
      Success: false,
      message: error.message,
    });
  }
};

module.exports = {
  handlebookstorecontroller,
  handlebooklistscontroller,
  handlebookupdatecontroller,
  handlebookdeletecontroller,
};
