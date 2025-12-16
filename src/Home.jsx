import Child from "./Child";
import Hello from "./Hello";

export default function Home() {
  return (
    <>
      <h1>홈</h1>
      <Child lunch="김밥" drink="콜라" price={5000}/>
      <br />
      <Child lunch="김치볶음밥" drink="사이다" price={12000}/> <br />
      <Child lunch="유부초밥"  drink="오렌지주스" price={8000}/> <br />
      <Child lunch="돈까스"  drink="환타" price={7000}/> <br />
      <Child lunch="칼국수"  drink="사이다" price={10000}/> <br />
      
      <hr/>
      <Hello name="철수" age={20} city="대구"/>
    </>
  );
}
