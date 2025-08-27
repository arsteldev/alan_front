import { useEffect, useState } from "react";
import { DS_BID_LOGS } from "../../../CONFIG/DEFOLTSTATE";
import { PRODMODE, theme_4 } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import moment from "moment/moment";
import style from "../styles/main.module.css";
import { ConfigProvider, Table, Tag } from "antd";

const LogsTable = ({ bidId, _token, action_type, setCurrent }) => {
  const [logs, setLogs] = useState(DS_BID_LOGS);
  const [loading, setLoading] = useState(PRODMODE);
  const get_logs_request = async () => {
    try {
      setLoading(true);
      let logsRes = await PROD_AXIOS_INSTANCE.get(
        `api/sales/bidlog/${bidId}?_token=${_token}&action_type=${action_type}`,
      );
      if (logsRes) {
        setLogs(logsRes.data.logs);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      align: "left",
      width: 120,
      render: (e) => (
        <div style={{ fontSize: "10px" }}>
          {moment(e * 1000).format("DD.MM.YYYY HH:mm:ss")}
        </div>
      ),
    },
    {
      title: "Событие",
      dataIndex: "actname",
      align: "left",
      width: 150,
      render: (e, v) => {
        if (v.action === 6) {
          return (
            <div className={style.timeline__link}>
              создана копия:
              <a
                style={{ paddingLeft: "5px" }}
                onClick={(_) =>
                  setCurrent({ page: "bid", data: { id: v.target_id } })
                }
              >{`id${v.target_id}`}</a>
            </div>
          );
        } else if (v.action === 3) {
          if (v.source_id) {
            return (
              <div className={style.timeline__link}>
                создание из документа:
                <a
                  style={{ paddingLeft: "5px" }}
                  onClick={(_) =>
                    setCurrent({ page: "bid", data: { id: v.source_id } })
                  }
                >{`id${v.source_id}`}</a>
              </div>
            );
          } else return <div>{e}</div>;
        } else return <div>{e}</div>;
      },
    },
    {
      title: "Инициатор",
      dataIndex: "username",
      align: "left",
      width: 180,
      render: (e) => <div style={{ fontSize: "10px" }}>{e}</div>,
    },
    {
      title: "Отдел",
      dataIndex: "placename",
      align: "center",
      render: (e, b) => (
        <div style={{ padding: "2px" }}>
          <Tag color={b.placecolor} style={{ fontSize: "10px" }}>
            {e}
          </Tag>
        </div>
      ),
    },
  ];

  useEffect(() => {
    PRODMODE && get_logs_request();
  }, [bidId]);

  return (
    <div className={style.log__table}>
      <ConfigProvider theme={theme_4}>
        <Table
          columns={columns}
          dataSource={logs}
          size={"small"}
          pagination={false}
          bordered={true}
          scroll={{
            y: 400,
          }}
          loading={loading}
        />
      </ConfigProvider>
    </div>
  );
};

export default LogsTable;
