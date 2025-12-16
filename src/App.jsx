import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import User from "./User";
import ProductList from "./ProductList";
import ProductDetail from "./ProductDetail";
import styled from "@emotion/styled";
const Nav = styled.nav`
  background: #111827;
  padding: 15px;
  // a {
  //   color: white;
  // }
  // a:hover {
  //   color: yellow;
  // }
  p {
    color: pink;
  }
`;
const MenuLink = styled(Link)`
  color: white;
  margin-right: 12px;
  text-decoration: none;
  font-weight: bold;
  &:hover {
    color: orange;
  }
`;

function App() {
  return (
    <BrowserRouter>
      {/* 상단메뉴 */}
      <Nav>
        <MenuLink to="/">홈</MenuLink> | <MenuLink to="/about">소개</MenuLink>|{" "}
        <MenuLink to="/user/철수/29/대구">이름 보기</MenuLink> |<MenuLink to="/product">상품목록</MenuLink>
        <p>안녕하세요 이모션 css 사용중</p>
      </Nav>
      {/* 페이지 이동 영역(화면) */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:name/:age/:city" element={<User />} />
        <Route path="/product" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
