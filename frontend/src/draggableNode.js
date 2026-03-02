export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        cursor: "grab",
        minWidth: 96,
        height: 60,
        display: "flex",
        alignItems: "center",
        borderRadius: 12,
        background:
          "linear-gradient(135deg, #4f46e5 0%, #6366f1 60%, #818cf8 100%)",
        justifyContent: "flex-start",
        padding: "10px 12px",
        gap: 8,
        boxShadow: "0 12px 30px rgba(15,23,42,0.25)",
        color: "#ffffff",
        fontFamily:
          "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSize: 13,
        fontWeight: 500,
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
      }}
      draggable
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: "999px",
          backgroundColor: "rgba(255,255,255,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontWeight: 600,
        }}
      >
        {label[0]}
      </div>
      <span>{label}</span>
    </div>
  );
};
