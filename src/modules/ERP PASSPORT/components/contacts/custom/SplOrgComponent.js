import React, { useEffect, useState } from "react";
import { Button, ConfigProvider, Input, Switch, Table, Tag } from "antd";
import { get_date_by_unix } from "../../../../ERP ORGLIST/helpers/get_date_by_unix";
import { PROD_AXIOS_INSTANCE } from "../../../../../API/API";
import { PRODMODE } from "../../../../../CONFIG/config";
import "./spl_style.css";
import style from "../../../styles/general.module.css";
import { faRetweet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const SplOrgComponent = ({ disabled, _token, userId, openNotification }) => {
  const [data, setData] = useState([]);
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingBtn, setLoadingBtn] = useState(false);

  // Данные для таблицы
  const columns = [
    {
      key: "email",
      dataIndex: "email",
      align: "left",
      title: <div>Email</div>,
      render: (e, v) => <div style={{ minWidth: "100px" }}>{e}</div>,
    },
    {
      key: "create_login",
      dataIndex: "create_login",
      align: "left",
      title: <div>Создан</div>,
      render: (e, v) => (
        <div style={{ minWidth: "50px" }}>
          {get_date_by_unix(e, "DD.MM.YYYY")}
        </div>
      ),
    },
    {
      key: "last_update",
      dataIndex: "last_update",
      align: "right",
      title: <div style={{ marginRight: "10px" }}>Обновлен</div>,
      render: (e, v) => (
        <div style={{ minWidth: "50px" }}>
          {get_date_by_unix(e, "DD.MM.YYYY")}
        </div>
      ),
    },
    {
      key: "deleted",
      dataIndex: "deleted",
      width: 90,
      title: <div>Статус</div>,
      align: "center",
      render: (e, v) => (
        <div
          style={{
            minWidth: "120px",
            textAlign: "right",
            lineHeight: "20px",
          }}
        >
          <Switch
            checkedChildren="активен"
            unCheckedChildren="выключен"
            disabled={disabled}
            checked={e === 0}
            onChange={(e) => changeAccess(v.email, e)}
          />
        </div>
      ),
    },
    {
      key: "update",
      dataIndex: "update",
      width: 90,
      title: <div>Сброс пароля</div>,
      align: "center",
      render: (e, v) => (
        <div
          style={{
            minWidth: "120px",
            textAlign: "center",
            lineHeight: "20px",
          }}
        >
          <Button
            onClick={(_) => resetAccessSplUser(v.email)}
            disabled={disabled}
            size="small"
            type="primary"
            loading={loadingBtn}
          >
            <FontAwesomeIcon icon={faRetweet} />
          </Button>
        </div>
      ),
    },
  ];

  // Локальная тема для компонентов Ant Design
  const localTheme = {
    components: {
      Table: {
        lineWidth: "0 !important",
        headerBg: "#fff !important",
        colorBgContainer: "transparent",
        headerSplitColor: "#fff !important",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 2,
        paddingSM: 0,
        padding: 2,
      },
      Input: {
        colorTextDisabled: "#919191",
        colorErrorText: "#1676fd",
        colorBgContainer: "transparent",
      },
    },
  };

  // Функция для получения данных SPL
  const getSplInfo = async () => {
    try {
      const formatData = { _token };
      setLoading(true);
      const response = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglistspl/${userId}`,
        formatData,
      );
      if (response) {
        setData(response.data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Функция для добавления нового пользователя SPL
  const addSplUser = async () => {
    try {
      const formatData = { _token, data: { email: newEmail } };
      setLoadingBtn(true);
      const response = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglistspl/create/${userId}`,
        formatData,
      );
      if (response) {
        openNotification(
          "Аккаунт создан",
          "Аккаунт пользователя SPL создан. На email пользователя отправлены данные для доступа к модулю.",
          "success",
          5,
        );
        await getSplInfo();
        setNewEmail("");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingBtn(false);
    }
  };

  // Функция для изменения статуса доступа пользователя
  const changeAccessSplUser = async (email, checked) => {
    try {
      const formatData = {
        _token,
        data: {
          email,
          deleted: checked ? 0 : 1,
        },
      };
      setLoading(true);
      const response = await PROD_AXIOS_INSTANCE.put(
        `api/sales/orglistspl/${userId}`,
        formatData,
      );
      if (response) {
        openNotification(
          "Права доступа обновлены",
          "Доступ пользователя к SPL модулю был изменен.",
          "success",
          5,
        );
        await getSplInfo();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Функция для изменения статуса доступа пользователя
  const resetAccessSplUser = async (email) => {
    try {
      const formatData = {
        _token,
        data: {
          email,
        },
      };
      setLoading(true);
      const response = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglistspl/password/${userId}`,
        formatData,
      );
      if (response) {
        openNotification(
          "Данные для входа обновлены",
          `Был сгенерирован новый пароль для доступа к SPL модулю, для почты ${email}. Пароль отправлен на указанную почту`,
          "success",
          5,
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Обновление статуса доступа в UI и на сервере
  const changeAccess = async (email, checked) => {
    const updatedData = data.map((item) =>
      item.email === email ? { ...item, deleted: checked ? 0 : 1 } : item,
    );
    await changeAccessSplUser(email, checked);
    setData(updatedData);
  };

  useEffect(() => {
    if (PRODMODE) {
      getSplInfo().then((r) => console.log("GET_SPL_DATA"));
    }
  }, []);

  return (
    <div id="SPL">
      <ConfigProvider theme={localTheme}>
        {data && data.length > 0 && (
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            loading={loading}
          />
        )}
      </ConfigProvider>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: "row",
          flexWrap: "nowrap",
          width: "100%",
          alignItems: "center",
          margin: "30px 0 10px",
        }}
      >
        <div style={{ width: "300px" }}>
          <Input
            style={{ margin: "-10px 0", fontWeight: "600 !important" }}
            className={style.inpt__passport}
            placeholder="Укажите email"
            value={newEmail}
            disabled={disabled}
            size="small"
            variant="filled"
            onChange={(e) => setNewEmail(e.target.value)}
            onClear={() => setNewEmail("")}
          />
        </div>
        <div
          style={{
            minHeight: "20px",
            minWidth: "50px",
            textAlign: "right",
            margin: "0 10px",
          }}
        >
          <ConfigProvider theme={localTheme}>
            <Button
              onClick={addSplUser}
              disabled={disabled}
              size="small"
              type="primary"
              loading={loadingBtn}
            >
              Предоставить модуль
            </Button>
          </ConfigProvider>
        </div>
      </div>
    </div>
  );
};

export default SplOrgComponent;
