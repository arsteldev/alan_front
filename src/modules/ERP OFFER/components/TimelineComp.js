import { Tabs, Timeline, Tooltip } from "antd";
import {
  CheckCircleOutlined,
  EyeOutlined,
  RedoOutlined,
} from "@ant-design/icons";
import moment from "moment";
import style from "../styles/main.module.css";
import { useEffect, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { DS_TIMELINE_OPTIONS } from "../../../CONFIG/DEFOLTSTATE";
import { PRODMODE } from "../../../CONFIG/config";
import LogsTable from "./LogsTable";
import TimelineText from "./TimelineText";
import TimelineHeader from "./TimelineHeader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBorderAll,
  faClone,
  faEye,
  faHouse,
  faPenToSquare,
  faSquareMinus,
  faSquarePlus,
} from "@fortawesome/free-solid-svg-icons";

const TimelineComp = ({
  create,
  update,
  view,
  bid_id,
  IS_PROD_MODE,
  _token,
  sourceId,
  setCurrent,
  bidData,
}) => {
  const [actionOptions, setActionOptions] = useState(
    PRODMODE ? null : DS_TIMELINE_OPTIONS,
  );
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState(actionOptions ? actionOptions[0].label : "");
  console.log(page);
  console.log(actionOptions);

  /*    const s = (e) => {
        e.log()
        console.log(actionOptions.find(el => el.key === page).icon)
    }*/

  const getIcon = (name) => {
    switch (name) {
      case "faHouse":
        return <FontAwesomeIcon style={{ color: "#ccc" }} icon={faHouse} />;
      case "faBorderAll":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon ===
                "faBorderAll"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faBorderAll}
          />
        );
      case "faEye":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon === "faEye"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faEye}
          />
        );
      case "faSquarePlus":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon ===
                "faSquarePlus"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faSquarePlus}
          />
        );
      case "faPenToSquare":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon ===
                "faPenToSquare"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faPenToSquare}
          />
        );
      case "faSquareMinus":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon ===
                "faSquareMinus"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faSquareMinus}
          />
        );
      case "faClone":
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon === "faClone"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faClone}
          />
        );
      default:
        return (
          <FontAwesomeIcon
            style={{
              color:
                actionOptions.find((el) => el.key === page).icon === "faHouse"
                  ? "#2c0272"
                  : "#ccc",
            }}
            icon={faHouse}
          />
        );
    }
  };

  useEffect(() => {
    setItems(
      actionOptions
        ? actionOptions.map((el) => {
            return {
              ...el,
              children: (
                <LogsTable
                  bidId={bid_id}
                  _token={_token}
                  action_type={el.value}
                  setCurrent={setCurrent}
                />
              ),
              label: <Tooltip title={el.label}>{getIcon(el.icon)}</Tooltip>,
              icon: null,
            };
          })
        : [],
    );
  }, [bidData, actionOptions, page]);

  const get_action_options_request = async () => {
    try {
      const format_data = {
        _token,
        data: {
          action_enum: 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/bidselects",
        format_data,
      );
      selects_response &&
        setActionOptions(selects_response.data.selects.action_enum);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };

  useEffect(() => {
    IS_PROD_MODE && get_action_options_request();
  }, [bid_id, bidData]);

  return (
    <div style={{ userSelect: "none" }}>
      <Timeline
        mode="left"
        items={[
          {
            children: sourceId ? (
              <TimelineHeader
                text={create.username}
                title={moment(create.date * 1000).format("DD.MM.YYYY HH:mm")}
                id={sourceId}
                setCurrent={setCurrent}
              />
            ) : (
              <TimelineText
                text={"Заявка создана"}
                title={moment(create.date * 1000).format("DD.MM.YYYY HH:mm")}
                subtitle={create.username}
              />
            ),
            color: "green",
            dot: (
              <CheckCircleOutlined
                style={{
                  fontSize: "16px",
                }}
              />
            ),
          },
          {
            children: (
              <TimelineText
                text={"Заявка обновлена"}
                title={moment(update.date * 1000).format("DD.MM.YYYY HH:mm")}
                subtitle={update.username}
              />
            ),
            color: "blue",
            dot: (
              <RedoOutlined
                style={{
                  fontSize: "16px",
                }}
              />
            ),
          },
          {
            children: (
              <TimelineText
                text={"Последний просмотр"}
                title={moment(view.date * 1000).format("DD.MM.YYYY HH:mm")}
                subtitle={view.username}
              />
            ),
            color: "purple",
            dot: (
              <EyeOutlined
                style={{
                  fontSize: "16px",
                }}
              />
            ),
          },
        ]}
      />
      <div className={style.segment__container}>
        <Tabs
          size={"small"}
          type="card"
          activeKey={page}
          items={items}
          onTabClick={(e) => setPage(e)}
        />
      </div>
    </div>
  );
};

export default TimelineComp;
