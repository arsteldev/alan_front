import { ConfigProvider, Table } from "antd";
import { orglist__theme } from "../../../CONFIG/config";
import { useEffect, useState } from "react";

const DataTable = ({ loadingOrgs, DATA, COLUMNS }) => {
  const [tableHeight, setTableHeight] = useState(window.innerHeight - 320);

  useEffect(() => {
    const handleResize = () => {
      setTableHeight(window.innerHeight - 350);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ConfigProvider theme={orglist__theme}>
      <Table
        loading={loadingOrgs}
        rowClassName={(record, index) =>
          index % 2 === 0 ? "table-row-light" : "table-row-dark"
        }
        dataSource={DATA}
        style={{ padding: "0 20px", fontFamily: "roboto" }}
        pagination={false}
        columns={COLUMNS}
        size={"small"}
        bordered={true}
        showHeader={true}
        scroll={{ y: tableHeight }}
        /*     sticky={{ offsetHeader: 220 }}*/
      />
    </ConfigProvider>
  );
};

export default DataTable;
