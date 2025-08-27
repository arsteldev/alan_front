import style from "../ERP CONFIG/styles/erpconfig.module.css";
import { ConfigProvider, Divider, Menu, Tag } from "antd";
import { PRODMODE, theme_7 } from "../../CONFIG/config";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import * as Icons from "@fortawesome/free-solid-svg-icons";
import { DS_COMPANY_INFO } from "../../CONFIG/DEFOLTSTATE";
import FreeCompany from "./components/FreeCompany";
import CuratorConfig from "./components/CuratorConfig";

const ConfigHeader = ({}) => {
  return (
    <div className={style.header__passport}>
      <div
        style={{ marginRight: "20px" }}
        className={style.header__passport__title}
      >
        конфигурация отдела продаж
      </div>
      <Tag
        bordered={true}
        color={"green"}
        style={{
          fontWeight: 600,
          fontSize: "12px",
          textTransform: "uppercase",
        }}
      >
        Все изменения сохраняются автоматически
      </Tag>
    </div>
  );
};

const ERPConfig = ({
  data,
  company_id,
  _token,
  setCurrent,
  openNotification,
}) => {
  const default_tabs = [
    {
      id: "1",
      name: "Свободные компании",
      fa_icon: "faClover",
      disabled: true,
    },
    {
      id: "2",
      name: "Кураторство",
      fa_icon: "faUsersLine",
      disabled: false,
    },
    {
      id: "3",
      name: "Внешний вид",
      fa_icon: "faEye",
      disabled: true,
    },
  ].map((el) => {
    return {
      disabled: el.disabled,
      id: el.id,
      key: el.id,
      label: el.name,
      icon: <FontAwesomeIcon icon={Icons[`${el.fa_icon}`]} />,
    };
  });
  const [companyInfo, setCompanyInfo] = useState(
    PRODMODE ? null : DS_COMPANY_INFO,
  );
  const [tabs, set_tabs] = useState(default_tabs);
  const [tabKey, setTabKey] = useState(data?.tab ? data?.tab : "2");
  const setSection = (key) => {
    setTabKey(key);
  };
  const [editMode, setEditMode] = useState(false);

  return (
    <div>
      <div className={style.main__container}>
        <div>
          <ConfigHeader
            companyInfo={companyInfo}
            company_id={company_id}
            editMode={editMode}
            _token={_token}
          />
          <div className={style.passport}>
            <div className={style.menu__passport}>
              <ConfigProvider theme={theme_7}>
                <Menu
                  defaultSelectedKeys={tabKey}
                  tabPosition={"left"}
                  onSelect={(e) => setSection(e.key)}
                  items={tabs}
                  size={"small"}
                />
              </ConfigProvider>
            </div>

            <div className={style.content__passport}>
              <Divider orientation="left" style={{ marginTop: "-20px" }}>
                <div className={style.section__header}>
                  {tabs.find((el) => el.id === tabKey).name}
                </div>
              </Divider>
              {tabKey === "1" && (
                <FreeCompany _token={_token} setCurrent={setCurrent} />
              )}
              {tabKey === "2" && (
                <CuratorConfig
                  _token={_token}
                  setCurrent={setCurrent}
                  openNotification={openNotification}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERPConfig;
