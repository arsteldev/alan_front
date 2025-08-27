import style from "./header.module.css";
import { ConfigProvider, Menu } from "antd";
import {
  ContactsOutlined,
  DollarOutlined,
  FileDoneOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import React from "react";
import { change_location_current } from "../../modules/ERP OFFERLIST/helpers/change_location";
import User from "../User/User";
import Settings from "../Settings/Settings";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { HOMEURL } from "../../CONFIG/config";

const Header = ({ current, setCurrent, wsStatus, user }) => {
  const onClick = (e) => {
    setCurrent({ page: e.key, data: { id: null } });
  };
  const items = [
    {
      label: "Организации",
      key: "orgs",
      link_name: "Список организаций",
      icon: <ContactsOutlined />,
    },
    {
      label: "Список заявок",
      key: "bids",
      link_name: "Список заявок",
      icon: <FileDoneOutlined />,
    },
    {
      label: "Прайс",
      key: "price",
      link_name: "Прайс",
      icon: <DollarOutlined />,
    },
    {
      label: "Настройки",
      key: "config",
      link_name: "Настройки",
      icon: <SettingOutlined />,
    },
  ];
  const localTheme = {
    components: {
      Menu: {
        itemBg: "transparent",
      },
    },
  };

  return (
    <div
      style={{
        position: "fixed",
        width: "100%",
        top: 36,
        zIndex: 200,
        background: "#fff",
        height: "75px",
        margin: "0 auto",
        maxWidth: "1920px",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className={style.main__container}>
        <div
          className={style.main__name}
          onClick={(_) => change_location_current(HOMEURL)}
        >
          {`ERP ${user?.user?.active_company_name}`}
        </div>

        <User />
      </div>
      <div className={style.main__menu__container}>
        <div
          className={style.main__subname}
          onClick={(_) => setCurrent({ page: "orgs", data: { id: null } })}
        >
          Отдел продаж
        </div>
        <div className={style.main__menu}>
          <ConfigProvider theme={localTheme}>
            <Menu
              onClick={onClick}
              selectedKeys={[current]}
              mode="horizontal"
              items={items}
              style={{ fontFamily: "roboto" }}
            />
          </ConfigProvider>
        </div>
        <div className={style.side__panel}>
          <div className={style.ws__status}>
            {wsStatus === true ? (
              <span>WS connection established</span>
            ) : (
              <span>WS connection lost</span>
            )}
            <div className={style.ws__status__icon}>
              <FontAwesomeIcon
                icon={faGlobe}
                style={{ color: wsStatus === true ? "green" : "red" }}
              />
            </div>
          </div>
          <Settings isBid={current === "bid"} />
        </div>
      </div>
    </div>
  );
};
export default Header;
