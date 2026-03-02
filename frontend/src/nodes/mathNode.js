import BaseNode from "../components/BaseNode";

export const MathNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Math Node"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      {/* <div>Add / Subtract numbers</div> */}
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">A</label>
        <input type="number" className="node-field-input" />
        <label className="node-field-label">B</label>
        <input type="number" className="node-field-input" />
      </div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Result</label>
        <input type="number" className="node-field-input" />
      </div>
    </BaseNode>
  );
};
