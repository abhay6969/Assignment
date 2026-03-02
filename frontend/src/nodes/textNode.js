import { useState, useMemo, useRef, useEffect } from "react";
import BaseNode from "../components/BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const textareaRef = useRef(null);

  // Auto resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [currText]);

  // Detect variables inside {{ }}
  const variables = useMemo(() => {
    const regex = /{{(.*?)}}/g;
    const matches = [...currText.matchAll(regex)];
    return [...new Set(matches.map((m) => m[1].trim()))];
  }, [currText]);

  return (
    <BaseNode
      id={id}
      title="Text Node"
      inputs={variables}
      outputs={["output"]}
      width={260}
      height={120}
    >
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Template</label>
        <textarea
          ref={textareaRef}
          className="node-field-textarea"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Type text with {{variables}}"
        />
        {variables.length > 0 && (
          <div className="node-variables-wrap">
            {variables.map((v) => (
              <span key={v} className="node-variable-chip">
                {v}
              </span>
            ))}
          </div>
        )}
      </div>
    </BaseNode>
  );
};
