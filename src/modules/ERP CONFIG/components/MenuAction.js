import React, { useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from "../styles/erpconfig.module.css";
import { Button } from "antd";

const MenuAction = ({
  openNotification,
  supervisor,
  _token,
  elem,
  getFreeConfig,
}) => {
  const [loading, setLoading] = useState(false);

  const approve = async (status) => {
    try {
      setLoading(true);
      const format_data = {
        status,
        _token,
      };
      let approved = await PROD_AXIOS_INSTANCE.put(
        `/api/curators/approved/${elem.id}`,
        format_data,
      );
      if (approved) {
        await getFreeConfig();
        const title = status ? "Заявка подтверждена" : "Заявка отклонена";
        const description = status
          ? "Заявка на кураторство была подтверждена"
          : "Заявка на кураторство была отклонена (или отозвана)";
        openNotification(title, description, "success", 5);
      }
    } catch (e) {
      openNotification("Ошибка обновления данных", e, "error", 5);
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.menu_action}>
      <Button
        className={style.menu_action__btn}
        size={"small"}
        color="danger"
        loading={loading}
        variant="filled"
        onClick={(_) => approve(false)}
      >
        {supervisor ? "Отклонить" : "Отозвать"}
      </Button>
      {supervisor && (
        <Button
          className={style.menu_action__btn}
          size={"small"}
          color="primary"
          loading={loading}
          variant="filled"
          onClick={(_) => approve(true)}
        >
          Подтвердить
        </Button>
      )}
    </div>
  );
};

export default MenuAction;
