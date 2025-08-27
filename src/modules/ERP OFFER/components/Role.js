import style from "../../../components/Settings/settings.module.css";
import { Tag } from "antd";
import React from "react";

const Role = ({ roles, setRole }) => {
  const get_tag_color = (id) => {
    switch (id) {
      case 1:
        return "geekblue";
      case 2:
        return "volcano";
      case 3:
        return "purple";
    }
  };
  return (
    <div>
      {roles
        ? roles.map((role, index) => (
            <div className={style.tag} onClick={(_) => setRole(role.place)}>
              <Tag color={get_tag_color(role.place)}>
                <span style={{ fontSize: "10px" }}>{role.accessname}</span>
              </Tag>
            </div>
          ))
        : []}
    </div>
  );
};

export default Role;
