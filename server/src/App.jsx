import { BrowserRouter, Routes, Route } from "react-router-dom";

import { NotesProvider } from "./context/NotesContext";

import Home from "./pages/Home";
import Archive from "./pages/Archive";
import Toast from "./components/Toast";

function App() {

  return (
    <NotesProvider>

      <BrowserRouter>

        <Toast />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/archive" element={<Archive />} />

        </Routes>

      </BrowserRouter>

    </NotesProvider>
  );
}

export default App;