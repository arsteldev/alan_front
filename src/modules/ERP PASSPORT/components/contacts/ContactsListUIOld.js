/*
import style from "../../styles/general.module.css";
import Modal from "antd/es/modal";
import { Alert, Button, ConfigProvider, Table, Tag } from "antd";
import ContactsMenu from "./ContactsMenu";
import Marquee from "react-fast-marquee";
import { theme_6 } from "../../../../CONFIG/config";
import { PlusOutlined } from "@ant-design/icons";

const ContactsListUI = ({
  containerStyle,
  fields,
  editMode,
  index,
  setIndex,
  columns,
  load,
  delete_person,
  add_person,
  post_data,
  cancelChanges,
  update_fields,
  notSaved,
}) => {
  return (
    <div style={containerStyle}>
      <div>
        <ContactsMenu
          fields={fields}
          editMode={editMode}
          index={index}
          setIndex={setIndex}
          delete_person={delete_person}
          add_person={add_person}
        />
      </div>
      <div className={style.content__cont}>
        <Modal
          open={index !== null}
          onOk={(_) => post_data()}
          onCancel={(_) => cancelChanges()}
          cancelText={"Отмена"}
          style={{
            top: 40,
          }}
          okText={"Сохранить"}
          title={
            <div>
              {`
                        ${fields[index]?.find((el) => el?.id === "name")?.value}
                        ${fields[index]?.find((el) => el?.id === "lastname")?.value}
                        `}
              {notSaved && <Tag color={"yellow"}>Не сохранено</Tag>}
            </div>
          }
          width={"800px"}
        >
          <div style={{ padding: "20px 0 50px" }}>
            <ConfigProvider theme={theme_6}>
              <Table
                pagination={false}
                dataSource={fields[index]}
                columns={columns}
                title={null}
                expandable={{
                  childrenColumnName: "next",
                }}
                loading={load}
                showHeader={false}
              />
            </ConfigProvider>

            {fields[index]?.find((el) => el?.id === "exittoorg")?.value !== 0 &&
              !notSaved && (
                <div
                  style={{
                    margin: "10px auto 20px",
                    width: "500px",
                    float: "left",
                  }}
                >
                  <Alert
                    message={
                      <Marquee
                        pauseOnHover
                        gradient={false}
                        autoFill={false}
                        speed={30}
                      >
                        <div style={{ padding: "0 20px" }}>
                          Сотрудник сменил место работы, контактная информация
                          могла устареть...
                        </div>
                      </Marquee>
                    }
                    type="warning"
                    size={"small"}
                    banner
                    action={
                      editMode && (
                        <Button
                          size="small"
                          className={style.approve__contact__btn}
                          type="primary"
                          disabled={!editMode}
                          onClick={(_) => update_fields("exittoorg", 0)}
                        >
                          Подтвердить контактную информацию
                        </Button>
                      )
                    }
                    showIcon
                  />
                </div>
              )}
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ContactsListUI;
*/
