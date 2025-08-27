import { Button } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons";

import MeetingsMenuUI from "./MeetingsMenuUI";
import dayjs from "dayjs";

const MeetingsMenu = ({
  fields,
  editMode,
  setIndex,
  delete_person,
  add_person,
  userId,
}) => {
  const data = fields.map((el, index) => {
    let person = { index: index };
    for (let property of el) {
      person[property.id] = property.value;
    }
    return person;
  });

  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      align: "left",
      render: (text) => (
        <div>{dayjs(text * 1000).format("DD.MM.YYYY HH:mm")}</div>
      ),
    },
    {
      title: "Событие",
      dataIndex: "type_cm",
      key: "type_cm",
      align: "left",
      render: (text) => (
        <div>
          {text === 0 ? "Не выбрано" : text === 1 ? "Звонок" : "Встреча"}
        </div>
      ),
    },
    {
      title: "Назначение",
      dataIndex: "subscriber",
      key: "subscriber",
      align: "left",
      render: (text) => <div>{text}</div>,
    },
    {
      title: "",
      key: "edit",
      align: "edit",
      width: 15,
      render: (e, v) => (
        <Button onClick={(_) => setIndex(v.index)} size={"small"}>
          {editMode && (v.creator === userId || v.creator === null) ? (
            <EditOutlined style={{ color: "orange", cursor: "pointer" }} />
          ) : (
            <EyeOutlined style={{ color: "dodgerblue", cursor: "pointer" }} />
          )}
        </Button>
      ),
    },
    {
      title: "",
      key: "del",
      align: "right",
      width: 15,
      render: (e, v) => (
        <Button
          onClick={(_) => delete_person(v.key)}
          disabled={!editMode}
          size={"small"}
        >
          <DeleteOutlined
            style={{ color: !editMode ? "#ccc" : "red", cursor: "pointer" }}
          />
        </Button>
      ),
    },
    {
      title: "",
      key: "new",
      align: "right",
      width: 15,
      render: (e, v) =>
        v.key === data[data.length - 1].key ? (
          <Button
            onClick={(_) => add_person()}
            disabled={!editMode}
            size={"small"}
          >
            <PlusOutlined
              style={{ color: !editMode ? "#ccc" : "green", cursor: "pointer" }}
            />
          </Button>
        ) : (
          <div style={{ minHeight: "20px", minWidth: "20px" }}></div>
        ),
    },
  ];
  return <MeetingsMenuUI columns={columns} data={data} />;
};

export default MeetingsMenu;
