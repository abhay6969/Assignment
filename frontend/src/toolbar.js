// toolbar.js
import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        borderBottom: "1px solid #e5e7eb",
        backgroundColor: "#f9fafb",
      }}
    >
      <div
        style={{
          maxWidth: "100%",
          margin: "0 auto",
          padding: "16px 24px 14px",
          fontFamily:
            "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >


        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 14,
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            boxShadow: "0 14px 35px rgba(15,23,42,0.06)",
          }}
        >
          <DraggableNode type="customInput" label="Input" />
          <DraggableNode type="llm" label="LLM" />
          <DraggableNode type="customOutput" label="Output" />
          <DraggableNode type="text" label="Text" />
          <DraggableNode type="math" label="Math" />
          <DraggableNode type="filter" label="Filter" />
          <DraggableNode type="image" label="Image" />
          <DraggableNode type="api" label="API" />
          <DraggableNode type="email" label="Email" />
          
        </div>
      </div>

    </div>
  );
};
