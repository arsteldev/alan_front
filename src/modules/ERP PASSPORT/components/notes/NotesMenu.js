import { Button } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import NotesMenuUI from "./NotesMenuUI";
import dayjs from "dayjs";

const NotesMenu = ({
  fields,
  editMode,
  setIndex,
  delete_person,
  add_person,
  index,
}) => {
  const data = fields.map((el, index) => {
    // Формируем массив необходимого формата из полученного
    let person = { index: index };
    // Создаем пустой объект контактного лица
    for (let property of el) {
      // На основе значений ID полей данных добавляем к объекту контактного лица соответствующие ключи
      person[property.id] = property.value;
      // Присваиваем ключам значения
    }
    return person;
  });
  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      align: "left",
      render: (text) => <div>{dayjs(text * 1000).format("DD.MM.YYYY")}</div>,
    },
    /*    {
      title: "Автор",
      dataIndex: "creator",
      key: "creator",
      align: "left",
      render: (text) => <div>{text}</div>,
    },*/
    {
      title: "Тема",
      dataIndex: "theme",
      key: "theme",
      align: "left",
      render: (text) => <div>{text}</div>,
    },
    {
      title: "Заметка",
      dataIndex: "notes",
      key: "notes",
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
          {editMode && (
            <EditOutlined style={{ color: "orange", cursor: "pointer" }} />
          )}
          {!editMode && (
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
  return (
    <NotesMenuUI
      columns={columns}
      data={data}
      add_person={add_person}
      editMode={editMode}
    />
  );
};

export default NotesMenu;
