"use client";
import Footer from "../components/footer";
import Header from "../components/header";
import Image from "next/image";

// Kitoblar ro'yxati
const books = [
  {
    title: "Xamsa",
    author: "Alisher Navoiy",
    image: "/books/b1.jpg",
    link: "https://anyflip.com/xbrjs/ojpa/basic",
  },
  {
    title: "O'tkan kunlar",
    author: "Abdulla Qodiriy",
    image: "/books/b2.jpg",
    link: "https://arm.navoiy-uni.uz/wp-content/uploads/2019/04/utgan_kunlar_ziyouz_com.pdf",
  },
  {
    title: "Kecha va kunduz",
    author: "Cho'lpon",
    image: "/books/b3.jfif",
    link: "https://anyflip.com/xbrjs/umme/basic",
  },
  {
    title: "Navoiy",
    author: "Oybek",
    image: "/books/b4.jpg",
    link: "https://mykitob.uz/badiiy-kitoblar/oybek-navoiy/",
  },
  {
    title: "Tabiat",
    author: "Asqad Muxtor",
    image: "/books/b5.jpg",
    link: "https://ru.scribd.com/document/742397235/Asqad-Muxtor-chinor",
  },
  {
    title: "Ufq",
    author: "Said Ahmad",
    image: "/books/b6.jpg",
    link: "https://uznel.natlib.uz:444/FN/dl_image/uload/userfiles/files/31_%20Ufq.pdf",
  },
  {
    title: "Muhabbat",
    author: "Erkin Vohidov",
    image: "/books/b7.jpg",
    link: "https://lib.jdpu.uz/storage/uploads/files/Erkin%20Vohidov.2019.pdf",
  },
  {
    title: "Turkiy guliston yoxud axloq",
    author: " Abdulla Avloniy",
    image: "/books/b8.png",
    link: "f",
  },
  {
    title: "Qiyomat",
    author: "Fyodor Dostoyevskiy",
    image: "/books/b9.jpg",
    link: "",
  },
  {
    title: "Urush va tinchlik",
    author: "Lev Tolstoy",
    image: "/books/b10.jpg",
    link: "",
  },
  {
    title: "Hikoyalar",
    author: "Anton Chexov",
    image: "/books/b11.jpg",
    link: "",
  },
  {
    title: "Usta va Margarita",
    author: "Mikhail Bulgakov",
    image: "/books/b12.jpg",
    link: "",
  },
  {
    title: "Ota va bola",
    author: "Ivan Turgenev",
    image: "/books/b13.jpg",
    link: "",
  },
  {
    title: "O'lik jonlar",
    author: "Nikolay Gogol",
    image: "/books/b14.webp",
    link: "",
  },
  {
    title: "Yevgeniy Onegin",
    author: "Aleksandr Pushkin",
    image: "/books/b15.jpg",
    link: "",
  },
  {
    title: "Sho'ro",
    author: "Chingiz Aytmatov",
    image: "/books/b16.jfif",
    link: "",
  },
];

const BookCard = ({ book }) => (
  <div className="relative overflow-hidden rounded-lg shadow-lg group hover:shadow-2xl transition">
    <Image
      src={book.image}
      alt={book.title}
      width={300}
      height={300}
      className="w-full h-[250px] object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <h3 className="text-white font-bold text-lg text-center">{book.title}</h3>
      <p className="text-white text-sm mb-2">{book.author}</p>
      <a
        href={book.link}
        target="_blank"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Читать
      </a>
    </div>
  </div>
);

const BooksPage = () => {
  return (
    <div className="flex flex-col justify-between min-h-screen">
      <Header />

      <div className="container mx-auto py-6 text-center">
        <h2 className="text-[16px] sm:text-[20px]">Человек, не имеющий собственного мнения, является распространителем чужих идей. Способность выражать своё мнение – это интеллектуальная свобода человека, его уверенность в себе.</h2>
      </div>

      <div className="container mx-auto py-10 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-1">
        {books.map((book) => (
          <BookCard key={book.title} book={book} />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default BooksPage;
