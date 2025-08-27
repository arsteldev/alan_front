import style from "../orglist.module.css";
import { ConfigProvider, InputNumber, Slider, Table } from "antd";
import { theme_3 } from "../../../CONFIG/config";

const LocalConfigView = ({ localConfig, setLocalConfig }) => {
  const columns = [
    {
      key: "name",
      dataIndex: "name",
      width: 200,
      render: (text, record) => (
        <div style={{ fontSize: "14px", fontWeight: 600 }}>{text}</div>
      ),
    },
    {
      key: "value",
      dataIndex: "value",
      render: (value, field) => {
        switch (field.type) {
          case "number":
            return (
              <div className={style.slider}>
                <div className={style.slider__slider}>
                  <Slider
                    min={field.min}
                    max={field.max}
                    size={"small"}
                    onChange={(val) =>
                      setLocalConfig((prev) => ({
                        ...prev,
                        [field.fieldName]: val,
                      }))
                    }
                    value={value}
                  />
                </div>

                <div>
                  <InputNumber
                    size={"small"}
                    style={{ width: "90px" }}
                    min={field.min}
                    max={field.max}
                    value={value}
                    addonAfter={`${field.unit}`}
                    onChange={(val) =>
                      setLocalConfig((prev) => ({
                        ...prev,
                        [field.fieldName]: val,
                      }))
                    }
                  />
                </div>
              </div>
            );
        }
      },
    },
  ];

  const datasource = [
    {
      name: "Размер шрифта в таблице",
      value: localConfig.table_font_size,
      type: "number",
      fieldName: "table_font_size",
      unit: "px",
      min: 10,
      max: 16,
    },
  ];

  return (
    <div className={style.local__config}>
      <ConfigProvider theme={theme_3}>
        <Table
          columns={columns}
          dataSource={datasource}
          pagination={false}
          size={"small"}
          showHeader={false}
        />
      </ConfigProvider>
    </div>
  );
};

export default LocalConfigView;
