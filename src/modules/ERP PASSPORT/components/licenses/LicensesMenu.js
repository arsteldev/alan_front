import { Button } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons";

import LicensesMenuUI from "./LicensesMenuUI";
import dayjs from "dayjs";
import {useEffect, useState} from "react";
import {PROD_AXIOS_INSTANCE} from "../../../../API/API";
import {PRODMODE} from "../../../../CONFIG/config";
import {DS_PASSPORT_SELECTS} from "../../../../CONFIG/DEFOLTSTATE";


const TypeComp = ({_token, propname, value, extValue}) => {
  const [name, setName] = useState("");

  const get_selects = async () => {
    const API_URL = "/api/sales/passportselects";
    try {
      let data =  {[`${propname}`]: 1,}
      if (extValue){data.document_type = extValue}
      const format_data = {_token,data};
      const selects_response = await PROD_AXIOS_INSTANCE.post(API_URL,format_data,);
      selects_response &&
      setName(selects_response.data.selects[`${propname}`].find(el => el.value === value).label);
    }
    catch (e) {console.log(e)}
    finally {}
  };
  useEffect(() => {
    PRODMODE ? get_selects() : setName(DS_PASSPORT_SELECTS[`${propname}`].find(el => el.value === value).label)
  }, [propname, value]);

  return <div>{name}</div>
}


const LicensesMenu = ({
                        fields,
                        editMode,
  setIndex,
  delete_person,
  add_person,
                        _token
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
      title: "№ лицензии или допуска",
      dataIndex: "name",
      key: "name",
      align: "left",
      render: (text) => <div>{text}</div>,
    },
    {
      title: "Тип",
      dataIndex: "document_type",
      key: "document_type",
      align: "left",
      render: (text) => <TypeComp propname={'document_type'} _token={_token} value={text} extValue={null}/>,
    },
    {
      title: "Вид",
      dataIndex: "type",
      key: "type",
      align: "left",
      render: (text, element) =><TypeComp propname={'type'} _token={_token} value={text} extValue={element.document_type}/>,
    },
    {
      title: "Дата начала",
      dataIndex: "start_date",
      key: "start_date",
      align: "left",
      render: (text) => <div>{dayjs(+text * 1000).format('DD.MM.YY')}</div>,
    },
    {
      title: "Дата окончания",
      dataIndex: "end_date",
      key: "end_date",
      align: "left",
      render: (text) => <div>{dayjs(+text * 1000).format('DD.MM.YY')}</div>,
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
  return <LicensesMenuUI columns={columns} data={data} add_person={add_person} editMode={editMode}/>;
};

export default LicensesMenu;
