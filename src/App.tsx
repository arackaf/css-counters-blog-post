import type { FC } from "react";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col m-12">
      <NumberedSection count={3} />
      <hr />
      <NumberedSection count={4} />
      <hr />
      <div className="flex flex-col gap-2 mt-2">
        <h1 className="title">This is a title</h1>
        <p>Content content content</p>
        <h1 className="title">This is the next title on the page</h1>
        <p>Content content content</p>
        <h1 className="title">This is a title</h1>
        <p>Content content content</p>
      </div>
      <hr />
      <br />

      <div className="nested">
        <h1 className="title">This is a title</h1>
        <p>Content content content</p>
        <h1 className="title">This is the next title</h1>
        <p>
          Content content content
          <div className="nested">
            <h1 className="title">Nested title</h1>
            <p>Content content content</p>
            <h1 className="title">Nested title</h1>
            <p>
              Content content content
              <div className="nested">
                <h1 className="title">Nested 2nd title</h1>
              </div>
            </p>
          </div>
        </p>
        <h1 className="title">Last title</h1>
        <p>Content content content</p>
      </div>
    </div>
  );
}

const NumberedSection: FC<{ count: number }> = ({ count }) => {
  return (
    <div className="counter-container p-2 flex flex-col gap-2">
      {Array.from({ length: count }).map((_, idx) => (
        <span key={idx}>This is line</span>
      ))}
    </div>
  );
};

export default App;
