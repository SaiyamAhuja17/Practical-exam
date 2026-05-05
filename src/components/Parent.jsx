import Child from "./Child";

function Parent() {
  const name = "Saiyam";
  const age = 19;

  return (
    <div>
      <h1>Parent Component</h1>
      <Child name={name} age={age} />
    </div>
  );
}

export default Parent;   