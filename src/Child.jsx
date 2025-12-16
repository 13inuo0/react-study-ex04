export default function Child(props) {
  return (
    <>
      오늘 도시락은 {props.lunch} 입니다. 음료수는 {props.drink} 마신다. 용돈은{" "}
      {props.price ? props.price.toLocaleString() : ""}원 받았다!
    </>
  );
}
