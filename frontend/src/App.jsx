import { Route, Routes } from "react-router";
import Dictionary from "./pages/Dictionary.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dictionary" element={<Dictionary />} />
    </Routes>
  );
}
