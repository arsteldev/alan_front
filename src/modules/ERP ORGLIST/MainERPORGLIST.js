import "@fontsource/inter";
import React, { useEffect, useState } from "react";
import { get_unix_by_datearray } from "./helpers/get_date_by_unix";
import {
  AppstoreOutlined,
  BarsOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import {
  DEVELOPMENTAPPURL,
  PRODMODE,
  PRODUCTAPPURL,
  RELEASE,
} from "../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../API/API";
import {
  DS_ORG_COLUMN_NAMES,
  DS_ORGANIZATIONS,
  DS_ORGLIST_LOCAL_CONFIG,
  DS_ORGS_FILTERS,
  DS_ORGS_SELECTS,
} from "../../CONFIG/DEFOLTSTATE";
import style from "./orglist.module.css";
import {
  Badge,
  ConfigProvider,
  Drawer,
  Dropdown,
  Popover,
  Segmented,
  Select,
  Tag,
  Tooltip,
} from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faFileInvoice,
  faFileInvoiceDollar,
  faFileSignature,
  faGears,
  faGlobe,
  faHandshake,
  faIdCard,
  faList,
  faListUl,
  faMusic,
  faPhoneVolume,
  faRotate,
} from "@fortawesome/free-solid-svg-icons";
import Header from "./components/Header";
import PaginationDOM from "./components/PaginationDOM";
import ListOfVisible from "../../Global Components/ListOfVisible";
import LocalConfigView from "./components/LocalConfigView";
import FilterPanel from "./components/FilterPanel";
import DataTable from "./components/DataTable";
import DataCards from "./components/DataCards";
import dayjs from "dayjs";
import {
  CuratorField,
  IdField,
  InnField,
  NameField,
  RegionField,
  TownField,
} from "./components/filters/FiltersFields";
import Curator from "../../Global Components/Curator";

const MainERPORGLIST = ({ setCurrent, _token, user }) => {
  // ** INITIALIZATION ** //
  const [filters, setFilters] = useState(DS_ORGS_FILTERS);
  const [select, setSelect] = useState(PRODMODE ? null : DS_ORGS_SELECTS);
  const [organizations, setOrganizations] = useState(
    PRODMODE ? null : DS_ORGANIZATIONS,
  );
  const [total, setTotal] = useState(DS_ORGANIZATIONS.length);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [load, setLoad] = useState(PRODMODE);
  const [openFilter, setOpenFilter] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(
    JSON.parse(localStorage.getItem("visible")) !== null
      ? JSON.parse(localStorage.getItem("visible"))
      : DS_ORG_COLUMN_NAMES,
  );
  const [loadingOrgs, setLoadingOrgs] = useState(false);
  const [loadingSelects, setLoadingSelects] = useState(PRODMODE);
  const [localConfig, setLocalConfig] = useState(DS_ORGLIST_LOCAL_CONFIG);
  const [localConfigView, setLocalConfigView] = useState(false);
  const [view, setView] = useState(
    localStorage.getItem("view") ? +localStorage.getItem("view") : 1,
  ); // Вид поиска

  const getBidsItems = (bids) => {
    return [
      {
        key: "bids",
        label: "Последние заявки",
        disabled: true,
      },
      {
        type: "divider",
      },
      ...(bids && bids.length > 0
        ? bids.map((bid, index) => {
            const key = bid.key;
            const date = bid.date;
            const type = bid.type;
            const object = bid.object;
            const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
            const Label = () => {
              return (
                <Tooltip title={`${object}`}>
                  <div
                    style={{ fontSize: "12px" }}
                    onClick={(_) =>
                      setCurrent({
                        page: "bid",
                        data: { id: key },
                      })
                    }
                  >
                    {`${formattedDate} | ${key} |  ${type}`}
                  </div>
                </Tooltip>
              );
            };
            return {
              key,
              label: <Label />,
              icon: (
                <FontAwesomeIcon
                  icon={faFileInvoiceDollar}
                  style={{ fontSize: "12px", marginRight: "5px" }}
                />
              ),
            };
          })
        : []),
    ];
  };
  const getCallsItems = (calls) => {
    return [
      {
        key: "1",
        label: "Последние звонки",
        disabled: true,
      },
      {
        type: "divider",
      },
      ...(calls && calls.length > 0
        ? calls.map((call, index) => {
            const key = call.find(
              (call_props) => call_props.id === "key",
            ).value;
            const date = call.find(
              (call_props) => call_props.id === "date",
            ).value;
            const creator =
              call.find((call_props) => call_props.id === "creator_name")
                .value || "Нет данных";
            const result =
              call.find((call_props) => call_props.id === "result").value ||
              "Нет данных";
            const subscriber = call.find(
              (call_props) => call_props.id === "subscriber",
            ).value;
            const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
            const Label = () => {
              return (
                <Tooltip title={`Результат: ${result}`}>
                  <div style={{ fontSize: "12px" }}>
                    {`${formattedDate} ${creator} ${subscriber}`}
                  </div>
                </Tooltip>
              );
            };
            return {
              key,
              label: <Label />,
              icon: (
                <FontAwesomeIcon
                  icon={faPhoneVolume}
                  style={{ fontSize: "12px", marginRight: "5px" }}
                />
              ),
            };
          })
        : []),
    ];
  };
  const getMeetingsItems = (meetings) => {
    return [
      {
        key: "1",
        label: "Последние встречи",
        disabled: true,
      },
      {
        type: "divider",
      },
      ...(meetings && meetings.length > 0
        ? meetings.map((meeting, index) => {
            const key = meeting.find(
              (meeting_props) => meeting_props.id === "key",
            ).value;
            const date = meeting.find(
              (meeting_props) => meeting_props.id === "date",
            ).value;
            const creator =
              meeting.find(
                (meeting_props) => meeting_props.id === "creator_name",
              ).value || "Нет данных";
            const result =
              meeting.find((meeting_props) => meeting_props.id === "result")
                .value || "Нет данных";
            const subscriber = meeting.find(
              (meeting_props) => meeting_props.id === "subscriber",
            ).value;
            const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
            const Label = () => {
              return (
                <Tooltip title={`Результат: ${result}`}>
                  <div style={{ fontSize: "12px" }}>
                    {`${formattedDate} ${creator} ${subscriber}`}
                  </div>
                </Tooltip>
              );
            };
            return {
              key,
              label: <Label />,
              icon: (
                <FontAwesomeIcon
                  icon={faHandshake}
                  style={{ fontSize: "12px", marginRight: "5px" }}
                />
              ),
            };
          })
        : []),
    ];
  };
  const getLicensesItems = (licenses) => {
    const licenses__items = [];

    if (licenses.licenses.length > 0) {
      licenses__items.push(
        {
          key: "1",
          label: "Лицензии",
          disabled: true,
        },
        {
          type: "divider",
        },
        ...(licenses.licenses && licenses.licenses.length > 0
          ? licenses.licenses.map((license, index) => {
              const key = index;
              const start_date = license.start_date;
              const end_date = license.end_date;
              const comment = license.comment;
              const name = license.name;

              const formattedStartDate = dayjs(start_date * 1000).format(
                "DD.MM.YYYY",
              );
              const formattedEndDate = dayjs(end_date * 1000).format(
                "DD.MM.YYYY",
              );
              const Label = () => {
                return (
                  <Tooltip
                    title={`Действие: ${formattedStartDate}-${formattedEndDate}`}
                  >
                    <div style={{ fontSize: "12px" }}>
                      {`${name}: ${comment}`}
                    </div>
                  </Tooltip>
                );
              };
              return {
                key,
                label: <Label />,
                icon: (
                  <FontAwesomeIcon
                    icon={faIdCard}
                    style={{ fontSize: "12px", marginRight: "5px" }}
                  />
                ),
              };
            })
          : []),
      );
    }
    if (licenses.tolerance.length > 0) {
      licenses__items.push(
        {
          key: "2",
          label: "Допуски",
          disabled: true,
        },
        {
          type: "divider",
        },
        ...(licenses.tolerance && licenses.tolerance.length > 0
          ? licenses.tolerance.map((tolerance, index) => {
              const key = index;
              const start_date = tolerance.start_date;
              const end_date = tolerance.end_date;
              const comment = tolerance.comment;
              const name = tolerance.name;

              const formattedStartDate = dayjs(start_date * 1000).format(
                "DD.MM.YYYY",
              );
              const formattedEndDate = dayjs(end_date * 1000).format(
                "DD.MM.YYYY",
              );
              const Label = () => {
                return (
                  <Tooltip
                    title={`Действие: ${formattedStartDate}-${formattedEndDate}`}
                  >
                    <div style={{ fontSize: "12px" }}>
                      {`${name}: ${comment}`}
                    </div>
                  </Tooltip>
                );
              };
              return {
                key,
                label: <Label />,
                icon: (
                  <FontAwesomeIcon
                    icon={faIdCard}
                    style={{ fontSize: "12px", marginRight: "5px" }}
                  />
                ),
              };
            })
          : []),
      );
    }
    return licenses__items;
  };

  // ** EFFECTS ** //
  useEffect(() => {
    // При первом запуске загружаем список значений селектов
    PRODMODE && get_selects_req();
  }, []);

  useEffect(() => {
    // При первом запуске и при изменении фильтров загружаем данные организаций
    const gto = setTimeout(() => {
      PRODMODE && get_ors__req();
    }, 1000);
    return () => clearTimeout(gto);
  }, [filters]);

  useEffect(() => {
    // При изменении региона, если он задан устанавливаем флаг видимости городам относящимся только к данному региону
    filters.regions &&
      setSelect((prev) => ({
        ...prev,
        towns: prev.towns.map((el) => ({
          ...el,
          visible: !filters.regions || el.id_region === filters.regions ? 2 : 1,
        })),
      }));
  }, [filters?.regions]);

  useEffect(() => {
    !loadingOrgs && !loadingSelects && setLoad(false);
  }, [loadingOrgs, loadingSelects]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--table-text--1",
      localConfig.table_font_size + "px",
    );
  }, [localConfig.table_font_size]);

  // ** FUNCTIONS ** //
  const loadMore = async () => {
    if (PRODMODE) {
      const newData = await fetchOrganizations(page + 1);
      if (newData && newData.length === 0) {
        setHasMore(false);
        return;
      }
      newData &&
        setOrganizations((prev) => (prev ? [...prev, ...newData] : newData));
      setPage((prev) => prev + 1);
    }
  };

  const fetchOrganizations = async (pageNumber) => {
    try {
      setLoadingOrgs(true);
      const format_data = {
        _token,
        data: {
          ...filters,
          page: pageNumber,
          created_date: get_unix_by_datearray(filters.created_date),
          active_date: get_unix_by_datearray(filters.active_date),
        },
      };
      let organizations_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/orglist",
        format_data,
      );
      return organizations_response.data.org_list;
    } catch (e) {
      console.log(e);
    } finally {
      setLoadingOrgs(false);
    }
  };

  // Получение списка организаций
  const get_ors__req = async (req, res) => {
    try {
      setLoadingOrgs(true);
      const format_data = {
        _token,
        data: {
          ...filters,
          created_date: get_unix_by_datearray(filters.created_date),
          active_date: get_unix_by_datearray(filters.active_date),
        },
      };
      let organizations_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/orglist",
        format_data,
      );
      setOrganizations(organizations_response.data.org_list);
      setTotal(organizations_response.data.total_count);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadingOrgs(false);
    }
  };

  // Получение списка значений для фильтров организаций
  const get_selects_req = async () => {
    // Получаем и устанавливаем знаения селектов фильтров, каждому городу устанавливаем флаг видимости (true)
    try {
      setLoadingSelects(true);
      const format_data = {
        _token,
        data: {},
      };
      let selects_res = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/orgfilterlist",
        format_data,
      );
      // Присваиваем флаг visible ородам, для последующей фильтрации по региону
      selects_res &&
        setSelect({
          ...selects_res.data.filters,
          towns: selects_res.data.filters.towns.map((el) => ({
            ...el,
            visible: 2,
          })),
        });
    } catch (e) {
      console.log(e);
    } finally {
      setLoadingSelects(false);
    }
  };

  // Устанавливает дефолтные значения фильтров
  const onClearF = (property_name) => {
    console.log(property_name);
    if (property_name === "all") {
      setFilters(DS_ORGS_FILTERS);
    } else {
      setFilters((prev) => ({ ...prev, [`${property_name}`]: null }));
    }
  };

  // Устанавливаем новые значения фильтрам
  const update_filters = (property_name, new_value) => {
    setFilters((prev) => ({ ...prev, [`${property_name}`]: new_value }));
  };

  // Получаем аббривиатуру профиля компании
  const get__profile = (id) => {
    switch (id) {
      case 9:
        return "АБ";
      case 2:
        return "М";
      case 4:
        return "ПМ";
      case 5:
        return "ПО";
      case 6:
        return "Р";
      case 1:
        return "Т";
      default:
        return "";
    }
  };

  // Скрытие колонок в таблице организаций
  const change__visible = (id) => {
    const configarr = visibleColumns.map((el) => {
      return el.id !== id ? el : { ...el, visible: !el.visible };
    });
    setVisibleColumns((prev) =>
      prev.map((el) => (el.id !== id ? el : { ...el, visible: !el.visible })),
    );
    localStorage.setItem("visible", JSON.stringify(configarr));
  };

  const set__view = (value) => {
    localStorage.setItem("view", value);
    setView(value);
  };

  const handleClickIdField = (event, value, v) => {
    const HOSTNAME = window.location.hostname;
    window.open(
      // `http://${RELEASE ? PRODUCTAPPURL : DEVELOPMENTAPPURL}/newsales?page=passport&id=${value}&status=true`,
      `http://${window.location.hostname}/sales?page=passport&id=${value}&status=true`,
      "_blank",
    );
  };

  const create_bid = async (type, org_id) => {
    try {
      const format_data = {
        _token,
        data: {
          org: org_id,
          type: type,
        },
      };
      let new_bid_response = await PROD_AXIOS_INSTANCE.post(
        "/sales/data/makebid",
        format_data,
      );
      if (new_bid_response) {
        new_bid_response &&
          setCurrent({
            page: "bid",
            data: { id: new_bid_response.data.bid.id },
          });
      }
    } catch (e) {
      console.log(e);
    } finally {
    }
  };

  const createNew = async () => {
    const format_data = { _token };
    let company_info_req = await PROD_AXIOS_INSTANCE.post(
      `/api/sales/orgcreate`,
      format_data,
    );
    if (company_info_req) {
      setCurrent({
        page: "passport",
        data: { id: company_info_req.data.org_id },
      });
    }
  };

  // COMPONENT_DATA

  // Устанавиливаем колонки таблицы организаций
  const COLUMNS = [
    {
      dataIndex: "id",
      title: (_) => (
        <IdField
          update_filters={update_filters}
          filters={filters}
          _token={_token}
        />
      ),
      key: "id",
      width: 70,
      align: "center",
      render: (value, v) => (
        <div
          style={{
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "10px",
          }}
          onClick={(event) => handleClickIdField(event, value, v)}
        >
          <Tag
            style={{
              fontSize: "12px",
            }}
            bordered={false}
            color={
              v.id_company === 1
                ? ""
                : user.user.active_company === v.id_company
                  ? "green"
                  : "volcano"
            }
          >
            {value}
          </Tag>
        </div>
      ),
    },
    {
      dataIndex: "name",
      title: (_) => (
        <NameField
          update_filters={update_filters}
          filters={filters}
          _token={_token}
          onClearF={onClearF}
        />
      ),
      key: "name",
      width: 200,
      align: "left",
      render: (value) => <div className={style.table__text}>{value}</div>,
    },
    {
      dataIndex: "inn",
      title: (_) => (
        <InnField
          update_filters={update_filters}
          filters={filters}
          _token={_token}
          onClearF={onClearF}
        />
      ),
      key: "inn",
      width: 100,
      align: "left",
      render: (value) => <div className={style.table__text}>{value}</div>,
    },
    {
      dataIndex: "region_name",
      key: "region_name",
      title: (_) => (
        <div className={style.header__filter__double}>
          <RegionField
            update_filters={update_filters}
            filters={filters}
            _token={_token}
            onClearF={onClearF}
          />
          <TownField
            update_filters={update_filters}
            filters={filters}
            _token={_token}
            onClearF={onClearF}
          />
        </div>
      ),
      width: 140,
      align: "left",
      render: (value, v) => (
        <div className={style.region__box}>
          <div className={style.table__text__variant}>{value}</div>
          <div className={style.table__text}>{v.town_name}</div>
        </div>
      ),
    },
    {
      dataIndex: "curator_name",
      key: "curator_name",
      title: (_) => (
        <CuratorField
          update_filters={update_filters}
          filters={filters}
          _token={_token}
        />
      ),
      width: 120,
      align: "left",
      render: (value, e) => (
        <div>
          <div className={style.curator__badge}>
            {e.change_curator && (
              <Tooltip
                title={
                  e.change_curator_me
                    ? "Вы отправили запрос на кураторство..."
                    : "В процессе смены куратора..."
                }
              >
                <FontAwesomeIcon
                  icon={faRotate}
                  spin
                  color={e.change_curator_me ? "#00ad34" : "#ff6100"}
                />
              </Tooltip>
            )}
          </div>
          <div
            className={style.table__text}
          >{`${e.curator_surname} ${e.curator_name && e.curator_name[0]}. ${e.curator_secondname && e.curator_secondname[0]}. `}</div>
        </div>
      ),
    },
    {
      dataIndex: "notes",
      key: "notes",
      title: (_) => <div className={style.table__title}>Памятка</div>,
      width: 50,
      align: "left",
      render: (value) =>
        (value && value) !== "" ? (
          <Tooltip title={value}>
            <div className={style.table__create}>
              <FontAwesomeIcon icon={faList} />
            </div>
          </Tooltip>
        ) : null,
    },
    {
      dataIndex: "profile",
      key: "profile",
      title: (_) => <div className={style.table__title}>Профиль</div>,
      width: 50,
      align: "center",
      render: (value, v) => (
        <Tooltip title={v.kindofactivity}>
          <div className={style.table__text}>{get__profile(value)}</div>
        </Tooltip>
      ),
    },
    {
      dataIndex: "website",
      key: "website",
      title: (_) => <div className={style.table__title}>Сайт</div>,
      width: 50,
      align: "center",
      render: (value) =>
        (value && value) !== "" ? (
          <Tooltip title={value}>
            <div
              className={style.table__create}
              onClick={(item) => window.open(`https://${value}`, "_blank")}
            >
              <FontAwesomeIcon icon={faGlobe} />
            </div>
          </Tooltip>
        ) : null,
    },
    {
      dataIndex: "is_prosound",
      key: "is_prosound",
      width: 50,
      title: (_) => <div className={style.table__title}>Профзвук</div>,
      align: "center",
      render: (value) =>
        value === 1 ? (
          <FontAwesomeIcon
            style={{ fontSize: "14px", color: "#7c7c7c" }}
            icon={faMusic}
          />
        ) : null,
    },
    {
      dataIndex: "licenses",
      key: "licenses",
      width: 50,
      title: (_) => <div className={style.table__title}>Лицензии</div>,
      align: "center",
      render: (value, v) =>
        value.length > 0 && (
          <>
            <Dropdown
              menu={{ items: getLicensesItems(value) }}
              placement="bottom"
            >
              <div
                className={style.table__create}
                onClick={(item) =>
                  v.id_company === user.user.active_company
                    ? setCurrent({
                        page: "passport",
                        data: { id: v.id, tab: "6" },
                      })
                    : console.log("fail")
                }
              >
                <FontAwesomeIcon icon={faFileSignature} />
                <Tag color={"volcano"}>{value.length}</Tag>
              </div>
            </Dropdown>
          </>
        ),
    },
    {
      dataIndex: "meetings",
      key: "meetings",
      width: 50,
      title: (_) => <div className={style.table__title}>Встречи</div>,
      align: "center",
      render: (value, v) =>
        value.length > 0 && (
          <>
            <Dropdown
              menu={{ items: getMeetingsItems(value) }}
              placement="bottom"
            >
              <div
                className={style.table__create}
                onClick={(item) =>
                  v.id_company === user.user.active_company
                    ? setCurrent({
                        page: "passport",
                        data: { id: v.id, tab: "14" },
                      })
                    : console.log("fail")
                }
              >
                <FontAwesomeIcon icon={faHandshake} />
                <Tag color={"magenta"}>{value.length}</Tag>
              </div>
            </Dropdown>
          </>
        ),
    },
    {
      dataIndex: "calls",
      key: "calls",
      width: 50,
      title: (_) => <div className={style.table__title}>Звонки</div>,
      align: "center",
      render: (value, v) =>
        value.length > 0 && (
          <>
            <Dropdown menu={{ items: getCallsItems(value) }} placement="bottom">
              <div
                className={style.table__create}
                onClick={(item) =>
                  v.id_company === user.user.active_company
                    ? setCurrent({
                        page: "passport",
                        data: { id: v.id, tab: "14" },
                      })
                    : console.log("fail")
                }
              >
                <FontAwesomeIcon icon={faPhoneVolume} />
                <Tag color={"green"}>{value.length}</Tag>
              </div>
            </Dropdown>
          </>
        ),
    },
    {
      dataIndex: "bid_count",
      key: "bid_count",
      width: 50,
      title: (_) => <div className={style.table__title}>Заявки</div>,
      align: "center",
      render: (value, v) =>
        v.bids.length > 0 && (
          <Dropdown menu={{ items: getBidsItems(v.bids) }} placement="bottom">
            <div
              className={style.table__create}
              onClick={(item) =>
                v.id_company === user.user.active_company
                  ? setCurrent({
                      page: "bids",
                      data: { id: v.id },
                    })
                  : console.log("fail")
              }
            >
              <FontAwesomeIcon icon={faListUl} />
              <Tag color={"geekblue"}>{v.bids.length}</Tag>
            </div>
          </Dropdown>
        ),
    },
    {
      dataIndex: "create_offer",
      key: "create_offer",
      width: 50,
      title: (_) => <div className={style.table__title}>Новое КП</div>,
      align: "center",
      render: (value, v) => (
        <div className={style.table__create}>
          <FontAwesomeIcon
            icon={faFileInvoice}
            onClick={(_) =>
              v.id_company === user.user.active_company
                ? create_bid(1, v.id)
                : console.log("fail")
            }
          />
        </div>
      ),
    },
    {
      dataIndex: "create_invoice",
      key: "create_invoice",
      width: 50,
      title: (_) => <div className={style.table__title}>Новый счет</div>,
      align: "center",
      render: (value, v) => (
        <div className={style.table__create}>
          <FontAwesomeIcon
            icon={faFileInvoiceDollar}
            onClick={(_) =>
              v.id_company === user.user.active_company
                ? create_bid(2, v.id)
                : console.log("fail")
            }
          />
        </div>
      ),
    },
  ]
    .map((el) => {
      let visible = visibleColumns.find((e) => e.id === el.key).visible;
      return visible ? el : null;
    })
    .filter((element) => element !== null);

  // Форматируем данные организаций для таблицы
  const DATA = organizations
    ? organizations.map((el) => {
        return {
          ...el,
          key: el.id,
          address: (
            <div style={{ margin: 0, padding: 0, minHeight: "50px" }}>
              {el.legal_address.address && (
                <p
                  style={{
                    margin: 0,
                    padding: 5,
                  }}
                >{`${el.legal_address.address.substring(0, 50)} ${el.legal_address.address.length > 50 ? "..." : ""}`}</p>
              )}
              {el.legal_address.address && el.fact_address.address && (
                <p
                  style={{
                    margin: 0,
                    padding: 5,
                  }}
                >
                  {el.legal_address.address === el.fact_address.address
                    ? "тот же"
                    : el.fact_address.address.substring(0, 50) + "..."}
                </p>
              )}
            </div>
          ),
        };
      })
    : [];

  // ** RENDER ** //
  if (load) return null;
  return (
    <div className={style.orglist__container}>
      {!loadingSelects && (
        <div className={style.overhead}>
          <div className={style.paginator__cont}>
            <span
              style={{
                fontSize: "12px",
                marginRight: "10px",
                color: "#00000073",
              }}
            >
              Найдено организаций:{" "}
            </span>
            <Tag color={"success"}>{total}</Tag>
            <Segmented
              size={"middle"}
              style={{
                marginRight: "10px",
              }}
              value={"1"}
              options={[
                {
                  label: (
                    <Tooltip title={"Новый паспорт"}>
                      <div>
                        <PlusOutlined onClick={(_) => createNew()} />
                      </div>
                    </Tooltip>
                  ),
                  value: "new",
                },
              ]}
            />
            <PaginationDOM
              page={filters.page}
              setPage={(p) => update_filters("page", p)}
              limit={filters.limit}
              total={total}
            />
            <div className={style.settings}>
              <Popover
                title={"Настройка видимости колонок"}
                content={
                  <ListOfVisible
                    visibleColumns={visibleColumns}
                    change__visible={change__visible}
                  />
                }
                showCancel={false}
              >
                <FontAwesomeIcon style={{ color: "#7c7c7c" }} icon={faEye} />
              </Popover>
            </div>
            <div
              className={style.settings}
              onClick={(_) => setLocalConfigView((prev) => !prev)}
            >
              <FontAwesomeIcon
                style={{ color: "#7c7c7c", cursor: "pointer" }}
                icon={faGears}
              />
            </div>
          </div>
          {view === 1 && (
            <div className={style.filter__panel}>
              <Header
                openFilter={openFilter}
                setOpenFilter={setOpenFilter}
                filters={filters}
                setFilters={setFilters}
                onClearF={onClearF}
                update_filters={update_filters}
                select={select}
                setCurrent={setCurrent}
                _token={_token}
              />
            </div>
          )}
        </div>
      )}

      {view === 1 && (
        <div className={style.mainTable__box}>
          <DataTable DATA={DATA} COLUMNS={COLUMNS} loadingOrgs={loadingOrgs} />
        </div>
      )}
      {view === 2 && DATA && (
        <div className={style.view__box}>
          <FilterPanel
            openFilter={openFilter}
            setOpenFilter={setOpenFilter}
            filters={filters}
            setFilters={setFilters}
            onClearF={onClearF}
            update_filters={update_filters}
            select={select}
            setCurrent={setCurrent}
            _token={_token}
          />
          <ConfigProvider
            theme={{
              components: {
                Card: { headerBg: "#f3f3f3" },
              },
            }}
          >
            <DataCards
              loadMore={loadMore}
              hasMore={hasMore}
              DATA={DATA}
              loadingOrgs={loadingOrgs}
              user={user}
              create_bid={create_bid}
              setCurrent={setCurrent}
              fetchOrganizations={fetchOrganizations}
            />
          </ConfigProvider>
        </div>
      )}
      <Drawer
        title="Настройки отображения контента"
        placement={"top"}
        onClose={(_) => setLocalConfigView(false)}
        height={200}
        size={"small"}
        open={localConfigView}
      >
        <LocalConfigView
          localConfig={localConfig}
          setLocalConfig={setLocalConfig}
        />
      </Drawer>
    </div>
  );
};

export default MainERPORGLIST;
