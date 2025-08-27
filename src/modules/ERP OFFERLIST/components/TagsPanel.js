import { Tag } from "antd";

const TagsPanel = ({ filter, onClearF, get_field_placeholder }) => {
  let result = [];
  for (let key in filter) {
    let tagData = null;
    if (filter[key]?.constructor === Array) {
      tagData = filter[key][0] && filter[key][1] && get_field_placeholder(key);
    } else if (
      key !== "page" &&
      key !== "comment" &&
      key !== "to" &&
      key !== "limit"
    ) {
      tagData = get_field_placeholder(key);
    }
    tagData &&
      result.push(
        filter[key] ? (
          <Tag
            closable
            style={{ cursor: "pointer", fontSize: "12px" }}
            color={"geekblue"}
            bordered={true}
            onClose={(_) => onClearF(key)}
          >
            {tagData}
          </Tag>
        ) : null,
      );
  }
  return result;
};
export default TagsPanel;
