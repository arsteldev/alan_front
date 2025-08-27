import React, { useEffect, useState } from "react";
import style from "../../styles/general.module.css";
import { Modal, Alert, Button, ConfigProvider, Table, Tag } from "antd";
import ContactsMenu from "./ContactsMenu";
import Marquee from "react-fast-marquee";
import { theme_6 } from "../../../../CONFIG/config";

const ModalTitle = ({ index, fields, notSaved }) => {
  const getModalWindowTitleText = (index, fields) => {
    return !index || !fields
      ? ""
      : `${fields[index]?.find((el) => el?.id === "name")?.value || ""} ${fields[index]?.find((el) => el?.id === "lastname")?.value || ""}`;
  };
  return (
    <div>
      {getModalWindowTitleText(index, fields)}
      {notSaved && <Tag color="volcano">Не сохранено</Tag>}
      {!notSaved && <Tag color="default">Нет изменений</Tag>}
    </div>
  );
};

const ContactsListUI = ({
  containerStyle,
  fields,
  editMode,
  index,
  setCurrenKey,
  setIndex,
  columns,
  load,
  deletePerson,
  addPerson,
  postData,
  cancelChanges,
  updateWorkStatus,
  notSaved,
  setNotSaved,
  onlyView,
}) => {
  const [isContactOutdated, setIsContactOutdated] = useState(false);
  useEffect(() => {
    // Проверка на устаревшую контактную информацию
    if (fields) {
      const field = fields[index]?.find(
        (el) => el?.id === "exittoorg",
      )?.children;
      const workstatus = field ? field[0]?.workStatusLabel : 0;
      setIsContactOutdated(workstatus === 3);
    }
  }, [fields, index, notSaved]);

  const confirmChanges = () => {
    postData();
    setIndex(null);
    setCurrenKey(null);
    setNotSaved(false);
  };
  const localTheme = {
    components: {
      Table: {
        cellFontSizeSM: 12,
        colorBgContainer: "#fff",
        headerBorderRadius: 0,
        lineWidth: 1,
        rowHoverBg: "#eeeeee",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 2,
        cellPaddingBlockSM: 4,
        cellPaddingInlineSM: 12,
      },
    },
  };

  if (!fields) return null;
  return (
    <div style={containerStyle}>
      {/* Меню контактов */}
      <ContactsMenu
        onlyView={onlyView}
        fields={fields}
        editMode={editMode}
        setIndex={setIndex}
        setCurrenKey={setCurrenKey}
        deletePerson={deletePerson}
        addPerson={addPerson}
      />

      {/* Контент */}
      <div className={style.content__cont}>
        {/*   Модальное окно */}
        <Modal
          open={index !== null}
          onOk={confirmChanges}
          onCancel={cancelChanges}
          cancelText="Отмена"
          okText="Сохранить"
          title={
            <ModalTitle index={index} fields={fields} notSaved={notSaved} />
          }
          style={{ top: 40 }}
          width="750px"
        >
          <div
            style={{
              padding: "20px 0 100px",
              marginTop: "30px",
            }}
          >
            <ConfigProvider theme={localTheme}>
              <Table
                pagination={false}
                dataSource={
                  fields[index]
                    ? fields[index].filter((el) => el.type !== "system")
                    : []
                }
                columns={columns}
                expandable={{ childrenColumnName: "next" }}
                loading={load}
                size={"small"}
                showHeader={false}
              />
            </ConfigProvider>
            {isContactOutdated && (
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
                  banner
                  action={
                    editMode && (
                      <Button
                        size="small"
                        className={style.approve__contact__btn}
                        type="primary"
                        disabled={!editMode}
                        onClick={() => updateWorkStatus()}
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
