import React, { useCallback, useEffect, useRef, useState } from "react";
import { ConfigProvider, FloatButton, notification, Spin } from "antd";
import style from "./main.module.css";
import {
  DEVELOPMENTAPPURL,
  globalBuddhistLocale,
  PRODMODE,
  PRODUCTAPPURL,
  RELEASE,
  theme_1,
} from "../../CONFIG/config";
import Header from "../Header/Header";
import MainERPORGLIST from "../../modules/ERP ORGLIST/MainERPORGLIST";
import MainPASSPORT from "../../modules/ERP PASSPORT/MainPASSPORT";
import MainOFFERLIST from "../../modules/ERP OFFERLIST/MainOFFERLIST";
import MainOffer from "../../modules/ERP OFFER/MainOffer";
import Bread from "../Bread/Bread";

import {
  CheckCircleOutlined,
  CloseCircleFilled,
  HomeOutlined,
  BugOutlined,
  RadiusUpleftOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { DS_CURRENCY, DS_PAGE } from "../../CONFIG/DEFOLTSTATE";
import Currency from "../Currency";
import { useDispatch, useSelector } from "react-redux";
import { getUserDataThunk } from "../../STORE/mainSlice";
import ERPConfig from "../../modules/ERP CONFIG/ERPConfig";
import Modal from "antd/es/modal";
import ErrorNotification from "../../Global Components/ErrorNotification";
import { useSearchParams } from "react-router-dom";
import Price from "../../modules/ERP PASSPORT/components/price/Price";
import Update from "../../Global Components/Update";
import PDFCreator from "../../modules/PDF/src/PDFCreator";
import { PROD_AXIOS_INSTANCE } from "../../API/API";

const Main = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const user = useSelector((state) => state.main.userData);
  const [api, contextHolder] = notification.useNotification();
  const socket = useRef(null); // WebSocket хранится в useRef
  const userRef = useRef(user); // Хранение актуального объекта user
  const [updateBidData, setUpdateBidData] = useState(null);
  const [newMess, setNewMessages] = useState(null);
  const [wsStatus, setWsStatus] = useState(null);
  const dispatch = useDispatch();
  const [currency, setCurrency] = useState(PRODMODE ? null : DS_CURRENCY);
  const [loading, setLoading] = useState(PRODMODE);
  const _token = document.querySelector('meta[name="csrf-token"]')?.content;
  const [current, setCurrent] = useState(
    searchParams.get("status")
      ? { page: searchParams.get("page"), data: { id: searchParams.get("id") } }
      : DS_PAGE,
  );
  const [errorModal, setErrorModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  document.title = `ERP ${user?.user?.active_company_name}  ${searchParams.get("id") ? "| " + searchParams.get("id") : ""}`;
  // Обновляем userRef при изменении user
  useEffect(() => {
    userRef.current = user;
  }, [user]);
  useEffect(() => {
    PRODMODE && get_currency();
    const get_currency_to = setInterval(() => {
      PRODMODE && get_currency();
    }, 60000);
    return () => clearInterval(get_currency_to);
  }, []);
  const get_currency = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
        data: {},
      };
      const currency_response = await PROD_AXIOS_INSTANCE.post(
        `/api/currency/getcurrency`,
        format_data,
      );
      if (currency_response) {
        setCurrency(currency_response.data);
      }
    } catch (e) {
      console.log(e);
      setCurrency(DS_CURRENCY);
    } finally {
      setLoading(false);
    }
  };

  // Устанавливаем статус WebSocket
  const handleWebSocketMessage = useCallback((event) => {
    try {
      const message = JSON.parse(event.data);
      const currentUser = userRef.current;
      if (!currentUser) {
        console.error("User reference is not available");
        return;
      }
      switch (message.action) {
        case "UPDATE":
          setUpdateBidData(message);
          break;
        case "IPTEL": {
          const isLocalNumber =
            +message.local_number === +currentUser.user.phone;
          const title = isLocalNumber ? message.title : message.local_number;
          const text = isLocalNumber ? message.text : currentUser.user.phone;
          openNotification(title, text, message.type, 0);
          break;
        }
        case "NEWMESSAGE":
          if (currentUser.user.id !== message.initiator) {
            openNotification(message.title, message.text, message.type, 0);
          }
          setNewMessages(message.text);
          break;
        case "NEWNOTIFY":
          if (currentUser.user.id === message.recipient) {
            openNotification(
              message.title,
              message.text,
              message.type,
              message.duration,
            );
          }
          break;
        default:
          console.warn("Unknown action:", message.action);
      }
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  }, []);
  const connectWebSocket = useCallback(() => {
    if (user && !socket.current) {
      socket.current = new WebSocket(
        `ws://${RELEASE ? PRODUCTAPPURL : DEVELOPMENTAPPURL}:5001`,
      );

      socket.current.onopen = () => {
        console.log("WebSocket connection established");
        setWsStatus(true); //  Устанавливаем статус соединения в true при открытии
      };

      socket.current.onmessage = handleWebSocketMessage;

      socket.current.onclose = () => {
        console.log("WebSocket connection closed");
        setWsStatus(false); //  Устанавливаем статус соединения в false при закрытии
        socket.current = null;
      };

      socket.current.onerror = (error) => {
        console.error("WebSocket error:", error);
        setWsStatus(false); //  Устанавливаем статус соединения в false при ошибке
        if (socket.current) {
          socket.current.close();
          socket.current = null;
        }
      };
    }
  }, [handleWebSocketMessage]);

  // Инициализация и управление WebSocket
  useEffect(() => {
    connectWebSocket();
    return () => {
      if (socket.current) {
        socket.current.close();
        socket.current = null;
      }
    };
  }, [connectWebSocket]);

  // Получение данных пользователя при загрузке компонента
  useEffect(() => {
    if (PRODMODE) {
      dispatch(getUserDataThunk());
    }
  }, [dispatch]);

  // Уведомления
  const openNotification = (title, message, type, duration = 3) => {
    const MessageIcon = ({ type }) => {
      switch (type) {
        case "warning":
          return <WarningOutlined style={{ color: "#ffc200" }} />;
        case "error":
          return <CloseCircleFilled style={{ color: "#ff4d4f" }} />;
        case "success":
          return <CheckCircleOutlined style={{ color: "#52c41a" }} />;
        default:
          return <RadiusUpleftOutlined />;
      }
    };

    api.open({
      showProgress: true,
      message: title,
      top: 200,
      duration,
      description: message,
      icon: <MessageIcon type={type} />,
    });
  };

  // Хлебные крошки
  const BREAD_ITEMS = [
    { href: "/sales", title: <HomeOutlined /> },
    {
      title:
        current.page === "orgs" || current.page === "passport" ? (
          <div onClick={() => setCurrent({ page: "orgs", data: { id: null } })}>
            Список организаций
          </div>
        ) : (
          <div onClick={() => setCurrent({ page: "bids", data: { id: null } })}>
            Список заявок
          </div>
        ),
    },
    {
      title:
        current.page === "passport" || current.page === "bid"
          ? current.data.id
          : "",
    },
  ];

  // Рендер компонента
  if (!user && PRODMODE) {
    return (
      <div className={style.load}>
        <Spin size="large" style={{ marginTop: "40vh" }} />
      </div>
    );
  }

  if (current.page === "pdf") return <PDFCreator _token={_token} />;

  if (current.page !== "pdf")
    return (
      <div className="App">
        <div className={style.main__container}>
          {contextHolder}
          <ConfigProvider theme={theme_1} locale={globalBuddhistLocale}>
            <Header
              user={user}
              current={current.page}
              setCurrent={setCurrent}
              wsStatus={wsStatus}
            />
            <div className={style.currency__box}>
              <Bread items={BREAD_ITEMS} />
              <Currency
                _token={_token}
                currency={currency}
                company_name={
                  user
                    ? user.companies.find(
                        (el) => el.id === user.user.active_company,
                      ).description
                    : ""
                }
              />
            </div>

            <div className={style.general__container}>
              {/*            <Divider style={{ margin: 0 }} />*/}
              {current.page === "orgs" && (
                <MainERPORGLIST
                  data={current.data}
                  user={user}
                  setCurrent={setCurrent}
                  _token={_token}
                  api={api}
                  openNotification={openNotification}
                />
              )}
              {current.page === "passport" && (
                <MainPASSPORT
                  company_id={current.data?.id || null}
                  data={current.data}
                  _token={_token}
                  api={api}
                  user={user}
                  setCurrent={setCurrent}
                  openNotification={openNotification}
                />
              )}
              {current.page === "bids" && (
                <MainOFFERLIST
                  data={current.data}
                  setCurrent={setCurrent}
                  user={user}
                  _token={_token}
                  api={api}
                />
              )}
              {current.page === "bid" && (
                <MainOffer
                  bid_id={current.data.id}
                  setCurrent={setCurrent}
                  _token={_token}
                  currency={currency}
                  api={api}
                  user={user}
                  userRole={user.user.sales_role}
                  updadeBidData={updateBidData}
                  data={current.data}
                  newMess={newMess}
                  openNotification={openNotification}
                />
              )}
              {current.page === "config" && (
                <ERPConfig
                  setCurrent={setCurrent}
                  _token={_token}
                  api={api}
                  openNotification={openNotification}
                  company_id={current.data?.id || null}
                />
              )}
              {current.page === "price" && <Price _token={_token} />}
            </div>
          </ConfigProvider>
          <FloatButton.Group shape="square" style={{ insetInlineEnd: 24 }}>
            <FloatButton
              icon={<WarningOutlined style={{ size: "10px" }} />}
              type="default"
              onClick={(_) => setUpdateModal(true)}
              tooltip={<div>Обновления</div>}
              size={"small"}
            />
            <FloatButton
              icon={<BugOutlined style={{ size: "10px" }} />}
              type="default"
              onClick={(_) => setErrorModal(true)}
              tooltip={<div>Сообщить об ошибке</div>}
              size={"small"}
            />
          </FloatButton.Group>
          <Modal
            title="Сообщение об ошибке"
            open={errorModal}
            onOk={(_) => setErrorModal(false)}
            okText={"Отправить"}
            onCancel={(_) => setErrorModal(false)}
            footer={[]}
            width={550}
          >
            <ErrorNotification
              user={user}
              openNotification={openNotification}
              _token={_token}
            />
          </Modal>

          <Modal
            title="Обновления программы"
            open={updateModal}
            onOk={(_) => setUpdateModal(false)}
            okText={"Отправить"}
            onCancel={(_) => setUpdateModal(false)}
            footer={[]}
            width={900}
          >
            <Update
              user={user}
              openNotification={openNotification}
              _token={_token}
            />
          </Modal>
        </div>
      </div>
    );
};

export default Main;
