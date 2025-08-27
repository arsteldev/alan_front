import style from "../../styles/general.module.css";
import Modal from "antd/es/modal";
import { ConfigProvider, Table } from "antd";
import LicensesMenu from "./LicensesMenu";
import { theme_6 } from "../../../../CONFIG/config";

const LicensesUI = ({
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
  _token,
}) => {
  const localtheme = {
    components: {
      Table: {
        cellFontSizeSM: 12,
        headerBorderRadius: 0,
        lineWidth: 1,
        rowHoverBg: "#fff",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 2,
        cellPaddingBlockSM: 12,
      },
    },
  };

  return (
    <div style={containerStyle}>
      <div>
        <LicensesMenu
          fields={fields}
          _token={_token}
          editMode={editMode}
          setIndex={setIndex}
          delete_person={delete_person}
          add_person={add_person}
          index={index}
        />
      </div>

      <div className={style.content__cont}>
        <Modal
          open={index !== null}
          onOk={(_) => post_data()}
          onCancel={(_) => cancelChanges()}
          cancelText={"Отмена"}
          okText={"Сохранить"}
          style={{ top: 40 }}
          title={fields[index]?.find((el) => el?.id === "nameorg")?.value}
          width="650px"
        >
          <div style={{ padding: "20px 0 50px" }}>
            <ConfigProvider theme={localtheme}>
              <Table
                pagination={false}
                dataSource={fields[index]}
                columns={columns}
                title={null}
                expandable={{ childrenColumnName: "next" }}
                loading={load}
                showHeader={false}
              />
            </ConfigProvider>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default LicensesUI;
