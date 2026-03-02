import BaseNode from "../components/BaseNode";

export const FilterNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Filter Node"
      inputs={["input"]}
      outputs={["filtered"]}
      width={220}
      height={120}
    >
      <div>Filters incoming data</div>
      <div className="node-form-group node-form-group--tight">
        <label className="node-field-label">Filter</label>
        <input type="text" className="node-field-input" />
      </div>
    </BaseNode>
  );
};
