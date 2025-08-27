import style from "../../styles/general.module.css";
import Modal from "antd/es/modal";
import { ConfigProvider, Table } from "antd";
import CustomersMenu from "./CustomersMenu";
import { theme_6 } from "../../../../CONFIG/config";

const CustomersUI = ({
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
}) => {
  return (
    <div style={containerStyle}>
      <div>
        <CustomersMenu
          fields={fields}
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
          style={{ top: 40 }}
          okText={"Сохранить"}
          title={
            <div style={{ minHeight: "24px" }}>
              {fields[index]?.find((el) => el?.id === "nameorg")?.value}
            </div>
          }
          width="650px"
        >
          <div style={{ padding: "20px 0 50px" }}>
            <ConfigProvider theme={theme_6}>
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

export default CustomersUI;
