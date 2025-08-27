import React from "react";
import { Segmented, Tooltip } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import style from "./styles/header.module.css";
import { RollbackOutlined } from "@ant-design/icons";

dayjs.locale("ru", {}, true);
const OfferListHeader = ({ id, setCurrent, list }) => {
  const back = () => {
    console.log(list);
    console.log(id);

    if (list) {
      setCurrent({ page: "orgs", data: { id: null } });
    } else if (id) {
      id && setCurrent({ page: "passport", data: { id: id } });
    } else {
      setCurrent({ page: "orgs", data: { id: null } });
    }
  };

  return (
    <div className={style.header__main}>
      <div>
        <Segmented
          size={"middle"}
          style={{ marginRight: "20px" }}
          value={"1"}
          onChange={(value) => back()}
          options={[
            {
              label: (
                <Tooltip title={"Назад"}>
                  <RollbackOutlined />
                </Tooltip>
              ),
              value: "back",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default OfferListHeader;
