import Footer from "./components/Footer";
import Header from "./components/Header";
import Main from "./components/Main";

const NoteContainer = () => {
  return (
    <div className="flex h-full  w-full flex-col">
      <Header />

      <main className="min-h-0 flex-1 overflow-auto">
        <Main />
      </main>

      <Footer />
    </div>
  );
};

export default NoteContainer;
