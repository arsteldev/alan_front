import style from "./settings.module.css";
import { Popover, Tag } from "antd";
import React from "react";
import Role from "../../modules/ERP OFFER/components/Role";
import {getUserDataThunk, setUserRoleThunk} from "../../STORE/mainSlice";
import {useDispatch, useSelector} from "react-redux";

const Settings = ({ isBid }) => {
  const data = useSelector(state => state.main.userData);
  const get_role_tag = (id) => {
    switch (id) {
      case 1:
        return (
          <Tag color={"geekblue"}>
            <span style={{ fontSize: "10px" }}>МЕНЕДЖЕР</span>
          </Tag>
        );
      case 2:
        return (
          <Tag color={"volcano"}>
            <span style={{ fontSize: "10px" }}>АДМИНИСТРАТОР</span>
          </Tag>
        );
      case 3:
        return (
          <Tag color={"purple"}>
            <span style={{ fontSize: "10px" }}>БУХГАЛТЕР</span>
          </Tag>
        );
      default:
        return null;
    }
  };
  const dispatch = useDispatch();
  const active_company = data ? data.user.active_company : null;
  const setRole = async (id) => {
    const res = await dispatch(setUserRoleThunk(id))
        if (res.type==='main/setUserRole/fulfilled'){
          dispatch(getUserDataThunk())
        }
   }
  const roles = data ? data.companies.find((el) => el.id === active_company).places : null;

  return (
    <div className={style.container}>
      {isBid && (
        <div className={style.role}>
          {data ? get_role_tag(data.user.sales_role) : null}{" "}
        </div>
      )}
      {!isBid && (
        <Popover content={<Role roles={roles} setRole={id => setRole(id)} />}>
          <div className={style.role}>
            {data ? get_role_tag(data.user.sales_role) : null}{" "}
          </div>
        </Popover>
      )}
    </div>
  );
};
export default Settings;
