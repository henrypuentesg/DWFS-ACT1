import "./Home.css";
import books from "../../mocks/books.mock.json";
import { useCart } from "../../hooks/useCart";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Home = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("title");
  const [filteredBooks, setFilteredBooks] = useState(books);

  const handleSearch = (value) => {
    setSearchTerm(value);
    filterBooks(value, filterType);
  };

  const handleFilterType = (type) => {
    setFilterType(type);
    filterBooks(searchTerm, type);
  };

  const filterBooks = (term, type) => {
    if (!term.trim()) {
      setFilteredBooks(books);
      return;
    }

    const lowerTerm = term.toLowerCase();

    const result = books.filter((book) => {
      switch (type) {
        case "title":
          return book.title.toLowerCase().includes(lowerTerm);
        case "author":
          return book.author.toLowerCase().includes(lowerTerm);
        case "category":
          return book.category && book.category.toLowerCase().includes(lowerTerm);
        case "price":
          const searchPrice = parseFloat(term);
          return !isNaN(searchPrice) && book.price === searchPrice;
        default:
          return true;
      }
    });

    setFilteredBooks(result);
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>📚 Librería Digital</h1>
        <p>Descubre miles de libros en un solo lugar</p>
      </div>

      <div className="home-container">
        <div className="books-section">
          <div className="search-bar-container">
            <div className="search-filters">
              <input
                type="text"
                placeholder="Buscar libro..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="search-input"
              />
              <select
                value={filterType}
                onChange={(e) => handleFilterType(e.target.value)}
                className="filter-select"
              >
                <option value="title">Título</option>
                <option value="author">Autor</option>
                <option value="category">Categoría</option>
                <option value="price">Precio</option>
              </select>
            </div>
            <p className="search-results">
              {filteredBooks.length} libro{filteredBooks.length !== 1 ? "s" : ""} encontrado{filteredBooks.length !== 1 ? "s" : ""}
            </p>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="books-grid">
              {filteredBooks.map((book) => (
                <div key={book.id} className="book-card">
                  <img src={book.image} alt={book.title} className="book-image" />
                  <div className="book-content">
                    <h2 className="book-title">{book.title}</h2>
                    <p className="book-author">Por: {book.author}</p>
                    {book.category && <p className="book-category">{book.category}</p>}
                    <p className="book-description">{book.description}</p>
                    <p className="book-price">${book.price}</p>
                    <div className="book-actions">
                      <button
                        className="btn btn-primary"
                        onClick={() => addToCart(book)}
                      >
                        Agregar al Carrito
                      </button>
                      <button
                        className="btn btn-outline"
                        onClick={() => navigate(`/book/${book.id}`)}
                      >
                        Ver Detalles
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No se encontraron libros que coincidan con tu búsqueda.</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSearchTerm("");
                  setFilteredBooks(books);
                }}
              >
                Ver Todos los Libros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;