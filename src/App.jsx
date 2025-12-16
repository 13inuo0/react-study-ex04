import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>
      {/* 상단메뉴 */}
      <nav>
        <Link to="/">홈</Link>
      </nav>
      {/* 페이지 이동 영역(화면) */}
      <Routes>
        <Route path="/" element={<Home/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
