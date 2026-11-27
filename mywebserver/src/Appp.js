import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homee from "./Homee";
import NextPage from "./NextPage";
function Appp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homee />} />
        <Route path="/next" element={<NextPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default Appp;
