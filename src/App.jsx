import { Route, Routes } from "react-router-dom";
import CollectionPage from "./pages/CollectionPage";
import Home from "./pages/Home";
import Nav from "./components/Nav";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-800 text-white p-4">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/media-save/collection" element={<CollectionPage />} />
      </Routes>

      <ToastContainer />
    </div>
  );
};

export default App;
