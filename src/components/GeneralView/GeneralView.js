import style from "./general.module.css";
import { useEffect, useState } from "react";
import { Divider, Input, Table } from "antd";
import { PROD_AXIOS_INSTANCE } from "../../API/API";
import { PRODMODE } from "../../CONFIG/config";

const InputDOM = ({ e, v, edit }) => {
  return (
    <div>
      <Input
        style={{ width: "100%", margin: "6px 0" }}
        value={e}
        disabled={edit}
        size={"small"}
        variant={"borderless"}
        onChange={(e) => console.log(v.prop_name, e.target.value)}
        enterButton="Search"
        onClear={(_) => console.log(v.prop_name)}
      />
    </div>
  );
};

const types_of_items = (e, v, edit) => {
  return <InputDOM e={e} v={v} edit={edit} />;
};

const GeneralView = ({ id, token, company_id }) => {
  const [edit, set_edit] = useState(false);
  /*    const update = (property_name, new_value) => {
            set_data(prev => ({...prev, [`${property_name}`]: new_value}))
        }*/

  const default_columns = [
    {
      dataIndex: "title",
      key: "title",
      width: 300,
      align: "left",
      render: (e) => <span className={style.properties__item_span}>{e}</span>,
    },
    {
      dataIndex: "data",
      key: "data",
      width: 500,
      align: "left",
      render: (e, v) => types_of_items(e, v, edit),
    },
  ];

  const [columns, set_columns] = useState(default_columns);
  const [load, setLoad] = useState(false);
  const [fields, set_fields] = useState([
    {
      id: "curator",
      type: "select",
      name: "Куратор",
      value: "",
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "creator",
      type: "string",
      name: "Создатель",
      value: "Чигинёва О. А.",
      title: null,
      postfix: null,
      select_value: 71,
    },
    {
      id: "dept",
      type: "string",
      name: "Департамент",
      value: null,
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "status",
      type: "select",
      name: "Статус",
      value: null,
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "comment",
      type: "string",
      name: "Комментарий",
      value: "",
      title: null,
      postfix: null,
      select_value: null,
    },
    {
      id: "an_phones",
      type: "multistring",
      name: "Группа полей",
      title: null,
      children: [],
    },
    {
      id: 2,
      type: "array",
      table: "an_licenses",
      column: null,
      name: "Лицензия МЧС",
      value: null,
      title: "проектирование",
      childrens: [
        {
          id: null,
          type: "select",
          table: "an_licenses",
          column: "id8an_typelicenses",
          name: "Тип лицензии",
          value: "проектирование",
          title: null,
          childrens: [
            {
              id: null,
              type: "select",
              table: "an_licenses",
              column: "id8an_typelicenses",
              name: "Тип лицензии",
              value: "проектирование",
              title: null,
              childrens: [],
              select_value: "1",
              where: "",
              deleted: null,
              source: "an_typelicenses",
            },
            {
              id: null,
              type: "string",
              table: "an_licenses",
              column: "number",
              name: "Номер лицензии",
              value: "1/12626 ",
              title: null,
              childrens: [],
              select_value: null,
              where: null,
              deleted: null,
              source: null,
            },
            {
              id: null,
              type: "string",
              table: "an_licenses",
              column: "comment",
              name: "Комментарий",
              value: "с 18.12.2007 г. по 18.12.2012 г.",
              title: null,
              childrens: [],
              select_value: null,
              where: null,
              deleted: null,
              source: null,
            },
          ],
          select_value: "1",
          where: "",
          deleted: null,
          source: "an_typelicenses",
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "number",
          name: "Номер лицензии",
          value: "1/12626 ",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "comment",
          name: "Комментарий",
          value: "с 18.12.2007 г. по 18.12.2012 г.",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
      ],
      select_value: null,
      where: "id8an_typelicenses",
      deleted: 0,
      source: null,
    },
    {
      id: 129,
      type: "array",
      table: "an_licenses",
      column: null,
      name: "Лицензия МЧС",
      value: null,
      title: "монтаж",
      childrens: [
        {
          id: null,
          type: "select",
          table: "an_licenses",
          column: "id8an_typelicenses",
          name: "Тип лицензии",
          value: "монтаж",
          title: null,
          childrens: [],
          select_value: "2",
          where: "",
          deleted: null,
          source: "an_typelicenses",
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "number",
          name: "Номер лицензии",
          value: "2/22797 ",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "comment",
          name: "Комментарий",
          value: "с 18.12.2007 г. по 18.12.2012 г.",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
      ],
      select_value: null,
      where: "id8an_typelicenses",
      deleted: 0,
      source: null,
    },
  ]);
  const [customfields, set_customfields] = useState([
    {
      id: "curator",
      type: "select",
      name: "Куратор",
      value: "",
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "creator",
      type: "string",
      name: "Создатель",
      value: "Чигинёва О. А.",
      title: null,
      postfix: null,
      select_value: 71,
    },
    {
      id: "dept",
      type: "string",
      name: "Департамент",
      value: null,
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "status",
      type: "select",
      name: "Статус",
      value: null,
      title: null,
      postfix: null,
      select_value: 0,
    },
    {
      id: "comment",
      type: "string",
      name: "Комментарий",
      value: "",
      title: null,
      postfix: null,
      select_value: null,
    },
    {
      id: "an_phones",
      type: "multistring",
      name: "Группа полей",
      title: null,
      children: [],
    },
    {
      id: 2,
      type: "array",
      table: "an_licenses",
      column: null,
      name: "Лицензия МЧС",
      value: null,
      title: "проектирование",
      childrens: [
        {
          id: null,
          type: "select",
          table: "an_licenses",
          column: "id8an_typelicenses",
          name: "Тип лицензии",
          value: "проектирование",
          title: null,
          childrens: [],
          select_value: "1",
          where: "",
          deleted: null,
          source: "an_typelicenses",
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "number",
          name: "Номер лицензии",
          value: "1/12626 ",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "comment",
          name: "Комментарий",
          value: "с 18.12.2007 г. по 18.12.2012 г.",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
      ],
      select_value: null,
      where: "id8an_typelicenses",
      deleted: 0,
      source: null,
    },
    {
      id: 129,
      type: "array",
      table: "an_licenses",
      column: null,
      name: "Лицензия МЧС",
      value: null,
      title: "монтаж",
      childrens: [
        {
          id: null,
          type: "select",
          table: "an_licenses",
          column: "id8an_typelicenses",
          name: "Тип лицензии",
          value: "монтаж",
          title: null,
          childrens: [],
          select_value: "2",
          where: "",
          deleted: null,
          source: "an_typelicenses",
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "number",
          name: "Номер лицензии",
          value: "2/22797 ",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
        {
          id: null,
          type: "string",
          table: "an_licenses",
          column: "comment",
          name: "Комментарий",
          value: "с 18.12.2007 г. по 18.12.2012 г.",
          title: null,
          childrens: [],
          select_value: null,
          where: null,
          deleted: null,
          source: null,
        },
      ],
      select_value: null,
      where: "id8an_typelicenses",
      deleted: 0,
      source: null,
    },
  ]);
  const get_fields = async () => {
    let fields_req = await PROD_AXIOS_INSTANCE.post(
      `/sales/data/orglist/${company_id}`,
      {
        _token: token,
        category_id: id,
        edit_mode: 0,
      },
    );
    if (fields_req) {
      set_fields(fields_req.data.data.fields);
      set_customfields(fields_req.data.data.custom_fields);
    }
  };

  useEffect(() => {
    PRODMODE && get_fields();
  }, []);

  const format_fields = (fields) => {
    console.log(fields);
    if (fields && fields.length > 0) {
      return fields.map((field) => {
        return {
          key: field.id || field.column,
          title: field.name,
          data: field.value,
          type: field.type,
          children: format_fields(field.childrens),
          options: null,
          prop_name: "org_secondname",
          disable: false,
        };
      });
    } else {
      return null;
    }
  };

  return (
    <div className={style.main__container}>
      <Divider orientation="left">Основная информация</Divider>
      <Table
        loading={load}
        dataSource={format_fields(fields)}
        pagination={false}
        columns={columns}
        size={"small"}
        bordered={false}
        showHeader={false}
      />
      {customfields && customfields.length > 0 && (
        <Table
          loading={load}
          dataSource={format_fields(customfields)}
          pagination={false}
          columns={columns}
          size={"small"}
          bordered={false}
          showHeader={false}
        />
      )}
    </div>
  );
};

export default GeneralView;
