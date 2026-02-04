import { Link, useParams } from "react-router-dom";
import books from "../../mocks/books.mock.json";
import { useCart } from "../../hooks/useCart";
import './BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const book = books.find(b => b.id === Number(id));

  if (!book) {
    return (
      <div className="book-detail">
        <header className="book-detail-header">
          <Link to="/home" className="back-to-home">Volver al Home</Link>
        </header>
        <div className="book-detail-card">
          <h2>📚 Libro no encontrado</h2>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book);
    alert(`"${book.title}" ha sido agregado al carrito`);
  };

  return (
    <div className="book-detail">
      <header className="book-detail-header">
        <Link to="/home" className="back-to-home">Volver al Home</Link>
      </header>
      <div className="book-detail-card">
        <img src={book.image} alt={book.title} className="book-image" />
        <div className="book-content">
          <div>
            <h2 className="book-title">{book.title}</h2>
            <p className="book-author">{book.author}</p>
            {book.category && <p className="book-category">{book.category}</p>}
            <p className="book-description">{book.description}</p>
          </div>
          <div>
            <p className="book-price">${book.price.toFixed(2)}</p>
            <button className="add-to-cart" onClick={handleAddToCart}>
              🛒 Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;