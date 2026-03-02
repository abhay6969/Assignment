import { useState } from "react";
import BaseNode from "../components/BaseNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  return (
    <BaseNode id={id} title="Input Node" outputs={["value"]} width={240}>
      <div className="node-form-group">
        <div>
          <label className="node-field-label">Name</label>
          <input
            type="text"
            className="node-field-input"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
          />
        </div>
        <div>
          <label className="node-field-label">Type</label>
          <select
            className="node-field-select"
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
