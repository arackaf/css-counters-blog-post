import type { FC } from "react";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col m-12">
      <NumberedSection count={3} />
      <hr />
      <NumberedSection count={4} />
    </div>
  );
}

const NumberedSection: FC<{ count: number }> = ({ count }) => {
  return (
    <div className="counter-container p-2 flex flex-col gap-2">
      {Array.from({ length: count }).map((x, idx) => (
        <span key={idx}>This is line {idx + 1}</span>
      ))}
    </div>
  );
};

export default App;
