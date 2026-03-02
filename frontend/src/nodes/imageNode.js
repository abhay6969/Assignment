import BaseNode from "../components/BaseNode";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Image Node"
      inputs={["prompt"]}
      outputs={["image"]}
    >
      <div>Generates an image</div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Prompt</label>
        <input type="text" className="node-field-input" />
      </div>
    </BaseNode>
  );
};
