import { useRef } from "react";

function RefDemo() {
  const count = useRef(0);
  const inputRef = useRef(null);
  const formRef = useRef(null);

  function scroll() {
    formRef.current.scrollIntoView({ behaviour: "smooth" });
  }

  function focusInput() {
    inputRef.current.focus();
  }

  function increase() {
    count.current = count.current + 1;
    console.log(count.current);
  }

  return (
    <div>
      <p>Use ref Demo</p>
      <button onClick={increase}>Increase Count</button>
      <input ref={inputRef} type="text" placeholder="Enter product Name?" />
      <button onClick={focusInput}>Focus Input</button>
      <button onClick={scroll}>Scroll</button>

      <div ref={formRef}>
        <h2>Add Product</h2>
      </div>
    </div>
  );
}

export default RefDemo;
