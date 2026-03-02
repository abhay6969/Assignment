import BaseNode from "../components/BaseNode";

export const EmailNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Email Node"
      inputs={["to", "body"]}
      outputs={["status"]}
    >
      {/* <div>Sends an email</div> */}
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">To</label>
        <input type="text" className="node-field-input" />
        <label className="node-field-label">Body</label>
        <textarea className="node-field-textarea" />
      </div>
    </BaseNode>
  );
};
