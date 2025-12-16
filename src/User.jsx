import { useParams } from "react-router-dom";
import { Card } from "./ProductList";
import Hello from "./Hello";

export default function User() {
  const { name, age, city } = useParams();

  return (
    <>
      <Card>
        <h1>유저 페이지</h1>
        <p>{name}님 환영합니다.</p>
        <p>{age}살 입니다.</p>
        <p>{city}에 삽니다.</p>
      </Card>
      <Hello name="수지" age={22} city="부산" />
    </>
  );
}
