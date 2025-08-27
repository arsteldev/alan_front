import { Tag } from "antd";

export const get_role_tag = (id) => {
  switch (id) {
    case 1:
      return (
        <Tag color={"geekblue"}>
          <span style={{ fontSize: "10px" }}>МЕНЕДЖЕР</span>
        </Tag>
      );
    case 2:
      return (
        <Tag color={"volcano"}>
          <span style={{ fontSize: "10px" }}>АДМИНИСТРАТОР</span>
        </Tag>
      );
    case 3:
      return (
        <Tag color={"purple"}>
          <span style={{ fontSize: "10px" }}>БУХГАЛТЕР</span>
        </Tag>
      );
    case 4:
      return (
        <Tag color={"gold"}>
          <span style={{ fontSize: "10px" }}>ЗАВЕРШЕНО</span>
        </Tag>
      );
    default:
      return null;
  }
};
