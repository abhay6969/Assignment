import BaseNode from "../components/BaseNode";

export const APINode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="API Request Node"
      inputs={["url"]}
      outputs={["response"]}
    >
      <div>Calls external API</div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">URL</label>
        <input type="text" className="node-field-input" />
      </div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Method</label>
        <select className="node-field-select">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Headers</label>
        <input type="text" className="node-field-input" />
      </div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Body</label>
        <textarea className="node-field-textarea" />
      </div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Response</label>
        <textarea className="node-field-textarea" />
      </div>
    </BaseNode>
  );
};
