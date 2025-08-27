import style from "../../styles/general.module.css";
import { useEffect, useState } from "react";
import {
  Button,
  ConfigProvider,
  Divider,
  Input,
  Select,
  Table,
  Tree,
} from "antd";
import {
  PRODMODE,
  theme_2,
  theme_3,
  theme_4,
  theme_5,
  theme_6,
} from "../../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../../API/API";
import {
  DS_COMPANY_PASSPORT_TAB1_FIELDS,
  DS_COMPANY_PASSPORT_TAB2_FIELDS,
  DS_COMPANY_PASSPORT_TAB3_FIELDS,
} from "../../../../CONFIG/DEFOLTSTATE";
import SelectComp from "../../../../Global Components/SelectComp";
import InputComp from "../../../../Global Components/InputComp";
import {
  DeleteOutlined,
  FileAddOutlined,
  FolderAddOutlined,
  PlusOutlined,
  SaveOutlined,
} from "@ant-design/icons";

const Parent = ({ structure, childrens }) => {
  console.log(structure);

  return <Table dataSource={childrens} columns={structure} />;
};

const GeneralView = ({
  theme_1,
  id,
  _token,
  company_id,
  editMode,
  post_data,
}) => {
  useEffect(() => {
    console.log("id: " + id);
  }, [id]);

  console.log(id);

  const DS = () => {
    switch (id) {
      case 1:
        return DS_COMPANY_PASSPORT_TAB1_FIELDS;
      case 2:
        return DS_COMPANY_PASSPORT_TAB2_FIELDS;
      case 3:
        return DS_COMPANY_PASSPORT_TAB3_FIELDS.map((el) => {
          return {
            id: el.id,
            label: el.label,
            key: el.key,
            value: el.value,
            cn: el.children,
            type: el.type,
            structure: el.structure,
          };
        });
    }
  };

  /*    const default_columns = [
            {
                dataIndex: 'label',
                key: 'label',
                width: 500,
                align: 'left',

                //render: (text, record) => record.type === 'parent' ? null : text
                //     render: e => (<span className={style.properties__item_span}>{e}</span>)
            },
            {
                dataIndex: 'value',
                key: 'value',
                width: 300,
                align: 'left',

                //render: (text, record) => record.type === 'parent' && null
                /!*            render: (e, v) => {
                        switch (v.type) {
                            case 'input':
                                return <InputComp value={e}
                                                  onchange={update_fields}
                                                  disabled={!editMode || v.id === 'id'}
                                                  field_name={v.id}
                                                  style={{width: '100%'}}
                                                  allowclear={false}
                                />
                            case 'select':
                                return <SelectComp disabled={!editMode}
                                                   onSelect={(e, val) => update_fields(v.id, val.value)}
                                                   value={e}
                                                   options_name={v.id}
                                                   _token={_token}
                                                   default_options={false}
                                                   allowclear={false}
                                                   onClear={update_fields}
                                                   type_of_data={1}
                                                   style={{width: '100%'}}
                                />
                            case 'parent':
                                return <Parent     structure={v.structure}
                                                   childrens={v.childrens}


                                                   disabled={!editMode}
                                                   onSelect={(e, val) => update_fields(v.id, val.value)}
                                                   value={e}
                                                   options_name={v.id}
                                                   _token={_token}
                                                   default_options={false}
                                                   allowclear={false}
                                                   onClear={update_fields}
                                                   type_of_data={1}
                                                   style={{width: '100%'}}
                                />
                        }
                    }*!/
            }


        ]*/
  /*    const [columns, set_columns] = useState(default_columns)*/
  const [fields, set_fields] = useState(DS(id));
  const get_fields = async () => {
    let fields_req = await PROD_AXIOS_INSTANCE.post(
      `api/sales/orglist/${company_id}/${id}`,
      {
        _token,
      },
    );
    if (fields_req) {
      const fields = fields_req.data.data;
      set_fields(
        fields.map((el) => ({ ...el, ch: el.children, children: null })),
      );
    }
  };
  const update_fields = (fieldName, value, element) => {
    console.log(element);
    console.log(fieldName);
    console.log(value);

    if (element) {
      set_fields((prevState) =>
        prevState.map((el, index) => {
          return el.id === element.id ? { ...el, cn: value } : el;
        }),
      );
    } else {
      set_fields((prevState) =>
        prevState.map((el, index) => {
          return el.id === fieldName ? { ...el, value: value } : el;
        }),
      );
    }
  };
  /*    useEffect(() => {
            set_columns(default_columns)
        }, [editMode]);*/

  useEffect(() => {
    PRODMODE && get_fields();
  }, []);

  console.log(fields);

  const DOM = fields.map((el) => {
    if (el.type !== "parent") {
      const columns = [
        {
          title: el.label,
          key: "label",
          dataIndex: "label",
          width: 300,
          align: "left",
          render: (text, record) => null,
        },
        {
          key: "value",
          dataIndex: "value",
          width: 500,
          align: "left",
          render: (e, v) => {
            switch (v.type) {
              case "input":
                return (
                  <InputComp
                    value={e}
                    onchange={(e, val) => update_fields(v.id, val.value)}
                    disabled={!editMode || v.id === "id"}
                    field_name={v.id}
                    style={{ width: "100%" }}
                    allowclear={false}
                    type={"filled"}
                  />
                );
              case "select":
                return (
                  <SelectComp
                    disabled={!editMode}
                    onSelect={(e, val) => update_fields(v.id, val.value)}
                    value={e}
                    options_name={v.id}
                    _token={_token}
                    default_options={false}
                    allowclear={false}
                    onClear={update_fields}
                    type_of_data={1}
                    style={{ width: "100%" }}
                  />
                );
            }
          },
        },
      ];
      return (
        <ConfigProvider theme={theme_6}>
          <Table
            pagination={false}
            dataSource={[{ ...el }]}
            columns={columns}
            title={null}
            showHeader={true}
          />
        </ConfigProvider>
      );
    } else {
      const columns = el.structure.map((element, index) => {
        return {
          ...element,
          width: index === 0 ? 300 : 150,
          render: (text, record) => {
            console.log(record);
            switch (record?.type) {
              case "input":
                return (
                  <InputComp
                    value={text}
                    onchange={(e, val) =>
                      update_fields(record.key, val.value, el)
                    }
                    disabled={!editMode || record.id === "id"}
                    field_name={record.key}
                    style={{ width: "100%" }}
                    allowclear={false}
                    type={"default"}
                  />
                );
              case "select":
                return (
                  <SelectComp
                    disabled={!editMode}
                    onSelect={(e, val) => update_fields(record.id, val.value)}
                    value={text}
                    options_name={record.id}
                    _token={_token}
                    default_options={false}
                    allowclear={false}
                    onClear={update_fields}
                    type_of_data={1}
                    style={{ width: "100%" }}
                  />
                );
            }
          },
        };
      });
      columns.push({
        title: "",
        dataIndex: "add",
        key: "add",
        align: "center",
        render: (text, record) => (
          <div>
            {record.value && (
              <DeleteOutlined
                style={{ fontSize: "12px", textAlign: "center", color: "red" }}
              />
            )}
            {!record.value && (
              <PlusOutlined
                style={{ fontSize: "12px", textAlign: "center", color: "blue" }}
              />
            )}
          </div>
        ),
        width: 30,
      });
      console.log(columns);
      console.log(el.cn);

      let empty_obj = {
        id: 0,
        key: 0,
        value: "",
        type: "input",
      };
      for (let field of el.structure) {
        empty_obj[`${field.key}`] = "";
      }

      const datasource =
        el.cn && el?.cn?.length > 0 ? [...el.cn, empty_obj] : [empty_obj];

      return (
        <div className={style.header_of_tableprops}>
          <ConfigProvider theme={theme_6}>
            <Table
              pagination={false}
              dataSource={datasource}
              columns={columns}
              showHeader={true}
              title={null}
              size={"middle"}
              bordered={true}
            />
          </ConfigProvider>
          {/*                    <div className={style.btn_of_add_props}><FileAddOutlined /></div>*/}
        </div>
      );
    }
  });

  return (
    <div className={style.main__container}>
      <Divider orientation="left">Основная информация</Divider>

      <div style={{ width: "900px" }}>{DOM}</div>

      {editMode && (
        <div className={style.btn__container}>
          <Button
            disabled={!editMode}
            style={{ width: "250px" }}
            title={"Сохранить"}
            onClick={(_) => post_data(fields, id)}
          >
            Сохранить
          </Button>
        </div>
      )}
    </div>
  );
};

export default GeneralView;
