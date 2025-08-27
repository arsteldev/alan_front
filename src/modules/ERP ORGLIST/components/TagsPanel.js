import { Tag } from "antd";

const TagsPanel = ({ filters, onClearF, searchTypes }) => {
  console.log(filters);
  let result = [];
  for (let key in filters) {
    // Если значением фильтра является массив, значит это фильтр дат
    let tagData = null;
    if (filters[key]?.constructor === Array) {
      tagData =
        filters[key][0] &&
        filters[key][1] &&
        searchTypes[key] &&
        searchTypes[key].placeholder
          .join()
          .slice(0, searchTypes[key].placeholder.join().indexOf(" "));
    } else if (key !== "page" && key !== "limit") {
      console.log(searchTypes);
      console.log(key);
      tagData = searchTypes[key].placeholder;
      console.log(tagData);
    }
    tagData &&
      result.push(
        filters[key] ? (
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
