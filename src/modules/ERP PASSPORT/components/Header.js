import style from "../styles/header.module.css";
import { ConfigProvider, Menu } from "antd";
import {
  ContactsOutlined,
  FileDoneOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useState } from "react";

const Header = ({ current, setCurrent }) => {
  const onClick = (e) => {
    console.log("click ", e);
    setCurrent(e.key);
  };
  const theme_1 = {
    // 1. Use dark algorithm
    components: {
      Menu: {
        horizontalItemSelectedColor: "#2c0273",
      },
    },
  };
  const items = [
    {
      label: "Организации",
      key: "orgs",
      icon: <ContactsOutlined />,
    },
    {
      label: "Список заявок",
      key: "bids",
      icon: <FileDoneOutlined />,
    },
    /*        {
            label: 'Navigation Three - Submenu',
            key: 'SubMenu',
            icon: <SettingOutlined />,
            children: [
                {
                    type: 'group',
                    label: 'Item 1',
                    children: [
                        {
                            label: 'Option 1',
                            key: 'setting:1',
                        },
                        {
                            label: 'Option 2',
                            key: 'setting:2',
                        },
                    ],
                },
                {
                    type: 'group',
                    label: 'Item 2',
                    children: [
                        {
                            label: 'Option 3',
                            key: 'setting:3',
                        },
                        {
                            label: 'Option 4',
                            key: 'setting:4',
                        },
                    ],
                },
            ],
        },
        {
            key: 'alipay',
            label: (
                <a href="https://ant.design" target="_blank" rel="noopener noreferrer">
                    Navigation Four - Link
                </a>
            ),
        },*/
  ];
  return (
    <div>
      <div className={style.main__container}>
        <div className={style.main__name}>ERP ARSTEL</div>
      </div>
      {/*            <div className={style.main__subcontainer}>
                <div className={style.main__subname}>Отдел продаж</div>
            </div>*/}
      <div className={style.main__menu__container}>
        <div className={style.main__subname}>Отдел продаж</div>
        <ConfigProvider theme={theme_1}>
          <Menu
            onClick={onClick}
            selectedKeys={[current]}
            mode="horizontal"
            items={items}
          />
        </ConfigProvider>
      </div>
    </div>
  );
};
export default Header;
