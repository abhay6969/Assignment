import { useState } from "react";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes: nodes,
          edges: edges,
        }),
      });

      const data = await response.json();

      alert(
        `Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag}`,
      );
    } catch (error) {
      console.error(error);
      alert("Backend connection error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const baseButtonStyle = {
    background:
      "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #4f46e5 100%)",
    color: "#ffffff",
    padding: "12px 22px",
    border: "none",
    borderRadius: 999,
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    boxShadow: "0 18px 40px rgba(79,70,229,0.45)",
    fontFamily:
      "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    transition:
      "transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
  };

  const disabledStyle = isSubmitting
    ? {
        opacity: 0.7,
        cursor: "default",
        boxShadow: "0 10px 25px rgba(79,70,229,0.30)",
      }
    : {};

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#f9fafb",
        borderTop: "1px solid #e5e7eb",
        padding: "16px 0 24px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <button
        onClick={handleSubmit}
        style={{ ...baseButtonStyle, ...disabledStyle }}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting…" : "Submit Pipeline"}
        {!isSubmitting && (
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: "999px",
              backgroundColor: "rgba(255,255,255,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
            }}
          >
            ⇧
          </span>
        )}
      </button>
    </div>
  );
};
