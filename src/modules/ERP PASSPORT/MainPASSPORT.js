import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  ConfigProvider,
  Divider,
  Menu,
  Segmented,
  Skeleton,
  Tag,
  Tooltip,
} from "antd";
import style from "./styles/main.module.css";
import * as Icons from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PROD_AXIOS_INSTANCE } from "../../API/API";
import { PRODMODE, theme_7 } from "../../CONFIG/config";
import {
  EditOutlined,
  LoadingOutlined,
  RollbackOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import {
  DS_COMPANY_INFO,
  DS_COMPANY_PASSPORT_TAB13_FIELDS,
  DS_COMPANY_PASSPORT_TAB1_FIELDS,
  DS_COMPANY_PASSPORT_TAB4_FIELDS,
  DS_COMPANY_PASSPORT_TAB5_FIELDS,
  DS_COMPANY_PASSPORT_TAB6_FIELDS,
  DS_COMPANY_PASSPORT_TAB8_FIELDS,
} from "../../CONFIG/DEFOLTSTATE";
import GeneralData from "./components/general/GeneralData";
import SalesData from "./components/SalesData";
import ContactData from "./components/contacts/ContactData";
import ContactList from "./components/contacts/ContactList";
import Customers from "./components/customers/Customers";
import Projects from "./components/projects/Projects";
import Licenses from "./components/licenses/Licenses";
import Meetings from "./components/meetings/Meetings";
import Chat from "./components/chat/Chat";
import History from "./components/history/History";
import Notes from "./components/notes/Notes";
import PassportHeader from "./components/PassportHeader";

const COMPONENTS_MAP = {
  1: GeneralData,
  2: SalesData,
  3: ContactData,
  4: ContactList,
  5: Customers,
  6: Licenses,
  7: null, // handled separately
  8: Projects,
  9: Chat,
  10: History,
  13: Notes,
  14: Meetings,
};

const MainPASSPORT = ({
  company_id,
  _token,
  setCurrent,
  openNotification,
  data,
  user,
}) => {
  const default_tabs = useMemo(
    () =>
      [
        { id: 1, name: "Основное", fa_icon: "faHouse" },
        { id: 2, name: "Отдел продаж", fa_icon: "faCommentsDollar" },
        { id: 3, name: "Контактная информация", fa_icon: "faEnvelopesBulk" },
        { id: 4, name: "Контактные лица", fa_icon: "faPeopleRoof" },
        { id: 5, name: "Фирмы плательщики", fa_icon: "faDragon" },
        { id: 14, name: "Встречи и звонки", fa_icon: "faMoneyCheckDollar" },
        { id: 6, name: "Лицензии и допуски", fa_icon: "faIdCard" },
        { id: 7, name: "КП и счета", fa_icon: "faListCheck" },
        { id: 8, name: "Проекты", fa_icon: "faSwatchbook" },
        { id: 9, name: "Чат", fa_icon: "faMessage" },
        { id: 10, name: "История", fa_icon: "faClockRotateLeft" },
        { id: 13, name: "Заметки", fa_icon: "faPaperclip" },
      ].map((el) => ({
        id: el.id,
        key: el.id,
        label:
          el.count && el.count > 0 ? (
            <>
              {el.name}{" "}
              <Tag
                style={{ position: "absolute", right: 5, top: 9 }}
                color="green"
              >
                {el.count}
              </Tag>
            </>
          ) : (
            <>{el.name}</>
          ),
        icon: <FontAwesomeIcon icon={Icons[el.fa_icon]} />,
        name: el.name,
      })),
    [],
  );
  const [tabs, set_tabs] = useState(default_tabs);
  const [tabKey, setTabKey] = useState(data?.tab ? data?.tab : "1");
  const [companyInfo, setCompanyInfo] = useState(
    PRODMODE ? null : DS_COMPANY_INFO,
  );
  const [i, setIndex] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState(false);
  const [fields, setFields] = useState(
    PRODMODE ? null : DS_COMPANY_PASSPORT_TAB8_FIELDS,
  );
  const [generalFields, setGeneralFields] = useState(
    PRODMODE ? null : DS_COMPANY_PASSPORT_TAB1_FIELDS,
  );
  const [contactsFacesFields, setContactsFacesFields] = useState(
    PRODMODE ? null : DS_COMPANY_PASSPORT_TAB13_FIELDS,
  );
  const [load, setLoad] = useState(PRODMODE);
  const get_company_info = useCallback(async () => {
    setLoad(true);
    try {
      const res = await PROD_AXIOS_INSTANCE.post(
        `/api/sales/orglist/${company_id}/1`,
        { _token, category_id: 1, edit_mode: 0 },
      );
      setCompanyInfo(res.data.data);
    } finally {
      setLoad(false);
    }
  }, [company_id, _token]);
  const get_tabs = useCallback(async () => {
    const res = await PROD_AXIOS_INSTANCE.post(
      `/sales/data/tablist/${company_id}`,
      { _token },
    );
    if (res) {
      set_tabs(
        res.data.tabs.map((el) => ({
          id: el.id,
          key: el.id,
          label:
            el.count && el.count > 0 ? (
              <>
                {el.name}
                <Tag
                  style={{ position: "absolute", right: 5, top: 9 }}
                  color="purple"
                >
                  {el.count}
                </Tag>
              </>
            ) : (
              <>{el.name}</>
            ),
          icon: <FontAwesomeIcon icon={Icons[el.fa_icon]} />,
          name: el.name,
        })),
      );
    }
  }, [company_id, _token]);
  const validateFields = useCallback((fields) => {
    return true; //временно
    if (!Array.isArray(fields)) {
      return false;
    }
    const validateField = (field) => {
      if (field.required && [null, ""].includes(field.value)) {
        return false;
      }

      if (field.type === "parent" && field.children) {
        return validateFields(field.children);
      }

      return true;
    };
    for (const item of fields) {
      // Обработка групп полей (массивов)
      if (Array.isArray(item)) {
        const deletedField = item.find((f) => f.id === "deleted");
        if (deletedField?.value === 1) continue;
        for (const field of item) {
          if (!validateField(field)) return false;
          // Проверка дочерних структур
          if (field.structure && Array.isArray(field.structure)) {
            for (const structureItem of field.structure) {
              if (structureItem.required && !field[structureItem.key]) {
                return false;
              }
            }
          }
        }
      }
      // Обработка отдельных полей (объектов)
      else if (typeof item === "object") {
        if (item.deleted === 1) continue;
        if (!validateField(item)) return false;
      }
    }
    return true;
  }, []);
  const post_data = async () => {
    try {
      setSaveStatus(true);
      const data = { _token, data: fields };
      const API_URL = `/api/sales/orglist/${company_id}/${tabKey}`;
      const response_put = await PROD_AXIOS_INSTANCE.put(API_URL, data);
      if (response_put) {
        const res = await PROD_AXIOS_INSTANCE.post(API_URL, { _token });
        setFields(res.data.data);
        openNotification("Сохранено", "", "success");
        setEditMode(false);
      }
    } catch (error) {
      console.error("Ошибка при сохранении данных:", error);
      openNotification(
        "Ошибка",
        "Не удалось сохранить данные. Попробуйте позже.",
        "error",
      );
    } finally {
      setSaveStatus(false);
    }
  };
  const post_contacts = async () => {
    try {
      setSaveStatus(true);
      const data = { _token, data: contactsFacesFields };
      const API_URL = `/api/sales/orglist/${company_id}/4`;
      const response_put = await PROD_AXIOS_INSTANCE.put(API_URL, data);
      if (response_put) {
        const res = await PROD_AXIOS_INSTANCE.post(API_URL, { _token });
        setContactsFacesFields(res.data.data);
        openNotification("Сохранено", "", "success");
        setEditMode(false);
      }
    } catch (error) {
      console.error("Ошибка при сохранении данных:", error);
      openNotification(
        "Ошибка",
        "Не удалось сохранить данные. Попробуйте позже.",
        "error",
      );
    } finally {
      setSaveStatus(false);
    }
  };

  const get_fields = useCallback(async () => {
    setLoad(true);
    try {
      const res = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglist/${company_id}/${tabKey}`,
        { _token },
      );
      setFields(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoad(false);
    }
  }, [tabKey]);
  const get_general_fields = useCallback(async () => {
    try {
      const res = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglist/${company_id}/1`,
        { _token },
      );
      setGeneralFields(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
    }
  }, [company_id, _token]);
  const get_contacts_faces_fields = useCallback(async () => {
    try {
      const res = await PROD_AXIOS_INSTANCE.post(
        `api/sales/orglist/${company_id}/4`,
        { _token },
      );
      setContactsFacesFields(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
    }
  }, [company_id, _token]);
  const setSection = useCallback(
    (key) => {
      setFields(null);
      key === "7"
        ? setCurrent({ page: "bids", data: { id: company_id } })
        : setTabKey(key);
    },
    [setCurrent, company_id],
  );

  useEffect(() => {
    if (PRODMODE) get_fields(tabKey);
  }, [tabKey]);

  useEffect(() => {
    if (PRODMODE) get_general_fields();
    if (PRODMODE) get_contacts_faces_fields();
    if (PRODMODE) get_company_info();
    if (PRODMODE) get_tabs();
  }, []);

  useEffect(() => {
    if (
      PRODMODE &&
      companyInfo &&
      companyInfo.find((el) => el.id === "name")?.value === ""
    ) {
      setEditMode(true);
    }
  }, [companyInfo]);

  const handlerMenu = useCallback(
    (value) => {
      switch (value) {
        case "back":
          setCurrent(
            data.back ? data.back : { page: "orgs", data: { id: null } },
          );
          break;
        case "edit":
          setEditMode((prev) => !prev);
          break;
        case "save":
          post_data();
          break;
        default:
          break;
      }
    },
    [setCurrent, data, post_data],
  );

  const options_of_first_menu = useMemo(
    () =>
      [
        {
          label: (
            <Tooltip title={"Вернуться к списку организаций"}>
              <RollbackOutlined />
            </Tooltip>
          ),
          value: "back",
          visible: true,
        },
        {
          label: (
            <Tooltip title={"Режим редактирования"}>
              <EditOutlined />
            </Tooltip>
          ),
          value: "edit",
          visible: true,
        },
        {
          label: (
            <Tooltip title={"Сохранить"}>
              {saveStatus ? (
                <LoadingOutlined spin />
              ) : (
                <SaveOutlined
                  className={
                    editMode
                      ? style.menu__passport__savebtn
                      : style.menu__passport__savebtn_d
                  }
                  /*                  style={{ color: editMode ? "#fff" : "#1d1e32" }}*/
                />
              )}
            </Tooltip>
          ),
          value: "save",

          visible: true,
          /*          visible: editMode,*/
        },
      ].filter((el) => el.visible),
    [saveStatus, editMode],
  );

  // Универсальные пропсы для дочерних компонентов
  const commonProps = {
    _token,
    company_id,
    editMode,
    post_data,
    post_contacts,
    saveStatus,
    setFields,
    fields,
    get_fields,
    load,
    openNotification,
    user,
    index: i,
    setIndex,
    setContactsFacesFields,
    get_contacts_faces_fields,
    generalFields,
    contactsFacesFields,
  };

  // Получаем компонент для текущего таба
  const TabComponent = COMPONENTS_MAP[tabKey];

  const localtheme = {
    components: {
      Segmented: {
        trackBg: "#1d1e32",
        colorText: "#fff",
        itemColor: "#fff",
        itemHoverColor: "#2dcb21",
      },
    },
  };
  return (
    <div className={style.main__container}>
      <div>
        <div className={style.menu__header}>
          <ConfigProvider theme={localtheme}>
            <Segmented
              size={"middle"}
              value={"bidId"}
              onChange={handlerMenu}
              options={options_of_first_menu}
            />
          </ConfigProvider>
        </div>
        <PassportHeader
          companyInfo={companyInfo}
          company_id={company_id}
          editMode={editMode}
          data={data}
          user={user}
          _token={_token}
          get_company_info={get_company_info}
          openNotification={openNotification}
        />
        <div className={style.passport}>
          <div className={style.menu__passport}>
            <ConfigProvider theme={theme_7}>
              <Menu
                defaultSelectedKeys={[tabKey]}
                tabposition={"left"}
                onSelect={(e) => setSection(e.key)}
                items={tabs}
                size={"small"}
              />
            </ConfigProvider>
          </div>
          <div className={style.content__passport}>
            {TabComponent && fields ? (
              <TabComponent {...commonProps} />
            ) : !fields ? (
              <Skeleton active />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPASSPORT;
