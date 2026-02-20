import React, { useState, useEffect } from "react";
import { bookBaseUrl } from "../axiosInstance";

const Home = () => {
  const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishedDate: "",
  });
  const [bookList, setBookList] = useState([]);
  const [editingBookId, setEditingBookId] = useState(null);

  const getAllBooks = async () => {
    try {
      const { data } = await bookBaseUrl.get("/booklists");
      setBookList(data.BookList || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllBooks();
  }, []);

  const handleForm = (e) => {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBookId) {
        // UPDATE
        const { data } = await bookBaseUrl.put(`/updatebook/${editingBookId}`, bookForm);
        if (data.Success) alert(data.message);
      } else {
        // CREATE
        const { data } = await bookBaseUrl.post("/addbook", bookForm);
        if (data.Success) alert(data.message);
      }
      setBookForm({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        PublishedDate: "",
      });
      setEditingBookId(null);
      getAllBooks();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      const { data } = await bookBaseUrl.delete(`/deletebook/${id}`);
      if (data.Success) {
        alert(data.message);
        getAllBooks();
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleEdit = (book) => {
    setBookForm({
      BookName: book.BookName,
      BookTitle: book.BookTitle,
      Author: book.Author,
      SellingPrice: book.SellingPrice,
      PublishedDate: book.PublishedDate,
    });
    setEditingBookId(book._id);
  };

  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      <form onSubmit={handleSubmit} className="w-full grid grid-cols-5 gap-3 my-4">
        <div className="flex flex-col gap-2">
          <label>Book name</label>
          <input
            className="border-2 border-gray-300 rounded-sm h-8 px-2"
            type="text"
            name="BookName"
            value={bookForm.BookName}
            onChange={handleForm}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label>Book title</label>
          <input
            className="border-2 border-gray-300 rounded-sm h-8 px-2"
            type="text"
            name="BookTitle"
            value={bookForm.BookTitle}
            onChange={handleForm}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label>Author</label>
          <input
            className="border-2 border-gray-300 rounded-sm h-8 px-2"
            type="text"
            name="Author"
            value={bookForm.Author}
            onChange={handleForm}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label>Selling price</label>
          <input
            className="border-2 border-gray-300 rounded-sm h-8 px-2"
            type="text"
            name="SellingPrice"
            value={bookForm.SellingPrice}
            onChange={handleForm}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label>Published date</label>
          <input
            className="border-2 border-gray-300 rounded-sm h-8 px-2"
            type="date"
            name="PublishedDate"
            value={bookForm.PublishedDate}
            onChange={handleForm}
          />
        </div>
        <div className="col-span-5 flex justify-end mt-2">
          <button
            type="submit"
            className="bg-gray-700 text-white h-9 px-5 rounded-md cursor-pointer"
          >
            {editingBookId ? "Update" : "Submit"}
          </button>
        </div>
      </form>

      <table className="w-full bg-white divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Book Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Book Title
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Author
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Selling Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Published Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {bookList.map((book, index) => (
            <tr className="hover:bg-gray-200" key={index}>
              <td className="px-6 py-3">{book.BookName}</td>
              <td className="px-6 py-3">{book.BookTitle}</td>
              <td className="px-6 py-3">{book.Author}</td>
              <td className="px-6 py-3">{book.SellingPrice}</td>
              <td className="px-6 py-3">{book.PublishedDate}</td>
              <td className="px-6 py-3 flex gap-2">
                <button
                  onClick={() => handleEdit(book)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
