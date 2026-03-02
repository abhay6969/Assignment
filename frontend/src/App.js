import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",

      }}
    >
      <div style={{ flexShrink: 0 }}>
        <PipelineToolbar />
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <PipelineUI />
      </div>
      <div style={{ flexShrink: 0 }}>
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
