import { useState } from "react";
import { Handle, Position } from "reactflow";

const BaseNode = ({
  id,
  title,
  children,
  inputs = [],
  outputs = [],
  width = 220,
  height = 120,
}) => {
  const [isHover, setIsHover] = useState(false);

  const baseCardStyle = {
    width,
    minHeight: height + inputs.length * 18,
    borderRadius: 16,
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(6px)",
    border: "px solidrgb(151, 166, 197)",
    padding: 14,
    position: "relative",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.05)",
    transition: "all .18s ease",
  };

  const hoverStyle = isHover
    ? {
        boxShadow: "0 20px 50px rgba(15,23,42,0.18)",
        transform: "translateY(-2px)",
        borderColor: "#c7d2fe",
        background:
          "radial-gradient(circle at top left, #eef2ff 0, #ffffff 40%)",
      }
    : {};

  return (
    <div
      style={{ ...baseCardStyle, ...hoverStyle }}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* Title */}
      <div className="base-node-title">
        <span>{title}</span>
        <span className="base-node-badge">Node</span>
      </div>

      {/* Content */}
      <div className="base-node-content">
        {children}
      </div>

      {/* Left handles (inputs) */}
      {inputs.map((inp, i) => (
        <Handle
          key={inp}
          type="target"
          position={Position.Left}
          id={`${id}-${inp}`}
          style={{
            top: 52 + i * 22,
            background: "#4f46e5",
            width: 12,
            height: 12,
            borderRadius: "999px",
            border: "2px solid #ffffff",
            boxShadow: "0 0 0 2px rgba(79,70,229,0.18)",
          }}
        />
      ))}

      {/* Right handles (outputs) */}
      {outputs.map((out, i) => (
        <Handle
          key={out}
          type="source"
          position={Position.Right}
          id={`${id}-${out}`}
          style={{
            top: 52 + i * 22,
            background: "#10b981",
            width: 12,
            height: 12,
            borderRadius: "999px",
            border: "2px solid #ffffff",
            boxShadow: "0 0 0 2px rgba(16,185,129,0.18)",
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
