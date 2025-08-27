import style from "./main.module.css";
import React, { useEffect, useState } from "react";
import { Table, Tooltip, Popover, Drawer, Tag, Input, Select } from "antd";
import { DownloadOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import PaginationDOM from "./components/PaginationDOM";
import { get_date_by_unix } from "./helpers/get_date_by_unix";
import {
  PayOfferDom,
  ProtectionOfferDom,
  TypeOfOfferDOM,
} from "./components/IconsDOM";
import PositionList from "./components/PositionList";
import { getHighlightedText } from "./helpers/getHighligtedText";
import { PROD_AXIOS_INSTANCE } from "../../API/API";
import {
  DEVELOPMENTAPPURL,
  PRODMODE,
  PRODUCTAPPURL,
  RELEASE,
} from "../../CONFIG/config";
import OfferListHeader from "./components/OfferListHeader";
import { get_role_tag } from "../ERP ORGLIST/helpers/get_role_tag";
import {
  DS_BIDS,
  DS_BIDS_COLUMN_NAMES,
  DS_BIDS_FILTERS,
  DS_BIDS_SELECTS,
} from "../../CONFIG/DEFOLTSTATE";
import ListOfVisible from "../../Global Components/ListOfVisible";
import Files from "../../Global Components/Files";
import DateDOM from "./components/DateDOM";
import { escapeRegExp } from "lodash";

const MainOFFERLIST = ({ setCurrent, data, user, _token }) => {
  // ** INITIALIZATION ** //
  const [bids, setBids] = useState(PRODMODE ? null : DS_BIDS);
  const [select, setSelect] = useState(PRODMODE ? null : DS_BIDS_SELECTS);
  const [visibleColumns, setVisibleColumns] = useState(DS_BIDS_COLUMN_NAMES);
  const [openFilter, setOpenFilter] = useState(false);
  const [open, setOpen] = useState(false);
  const [load, setLoad] = useState(PRODMODE);
  const [total, setTotal] = useState(0);
  const [isFilesOpen, setIsFilesOpen] = useState(false); // Открытие бокового меню со списком файлов
  const [currentBidId, setCurrentBidId] = useState(null);
  const [isAddDrawer, setIsAddDrawer] = useState(false); // Открытие бокового меню с дополнительными данными по заявке
  const [filter, setFilter] = useState(
    data.id ? { ...DS_BIDS_FILTERS, company_id: data.id } : DS_BIDS_FILTERS,
  );
  const [addBidId, setAddBidId] = useState(null);
  const [tableHeight, setTableHeight] = useState(window.innerHeight - 320);

  // ** REQUESTS ** //

  // Получение списка заявок
  const get_bids_req = async () => {
    try {
      setLoad(true);
      const format_data = {
        _token,
        data: {
          ...filter,
          dates: filter.dates
            ? [
                +filter.dates[0].startOf("day").format("x"),
                +filter.dates[1].endOf("day").format("x"),
              ]
            : null,
        },
      };
      let offer_response = await PROD_AXIOS_INSTANCE.post(
        `/sales/data/offerlist`,
        format_data,
      );
      if (offer_response) {
        setBids(offer_response.data.bid_list);
        setTotal(offer_response.data.total_count);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoad(false);
    }
  };

  // Получение списка значений для фильтров заявок
  const get_selects_req = async () => {
    try {
      const selects_res = await PROD_AXIOS_INSTANCE.get(
        "/api/sales/filterlist",
      );
      selects_res && setSelect(selects_res.data.filters);
    } catch (e) {
      console.log(e);
    }
  };

  // Скрытие колонок в таблице заявок
  const change__visible = (id) => {
    setVisibleColumns((prev) =>
      prev.map((el) => (el.id !== id ? el : { ...el, visible: !el.visible })),
    );
  };

  const convert_itemName_to_selectName = (itemName) => {
    switch (itemName) {
      case "stage_status":
        return "stage_select";
      case "pay_status":
        return "pay_select";
      case "type":
        return "type_select";
      case "protect_status":
        return "protection_project";
    }
  };

  // ** EFFECTS ** //

  //При изменении параметров фильтра, компании или роли запуск функции получения данных заявок
  useEffect(() => {
    const get_bids_req_to = setTimeout(() => {
      PRODMODE && user && get_bids_req();
    }, 500);
    return () => clearTimeout(get_bids_req_to);
  }, [filter, user]);

  //Запуск функции получения параметров доступа и ролей
  useEffect(() => {
    PRODMODE && get_selects_req();
  }, []);

  //Запуск функции получения параметров доступа и ролей
  useEffect(() => {
    !filter.company_id &&
      setCurrent({ page: "bids", data: { id: null, ext_id: null } });
  }, [filter.company_id]);

  // ** FUNCTIONS ** //

  // Устанавливает дефолтные значения фильтров
  const onClearF = (property_name) => {
    if (property_name === "all") {
      setFilter(DS_BIDS_FILTERS);
    } else {
      setFilter((prev) => ({ ...prev, [`${property_name}`]: null }));
    }
  };

  // Устанавливаем новые значения фильтрам
  const update_filters = (property_name, new_value) => {
    setFilter((prev) => ({
      ...prev,
      [`${property_name}`]: new_value,
    }));
  };

  // Переходит на выбранную заявку
  const openBid = (e) => {
    let bidId = e.target
      .closest("tr")
      .querySelector(".link")
      .getAttribute("bidid");
    setCurrent({ page: "bid", data: { id: bidId, ext_id: data.id } });
  };

  // Показывает боковую панель со списокм файлов заявки
  const openFiles = (id) => {
    setIsFilesOpen(!isFilesOpen);
    setCurrentBidId(id);
  };

  // Показывает боковую панель с дополнительными данными по заявке
  const openAddData = (id) => {
    setAddBidId(id);
    setIsAddDrawer(true);
  };

  // Скрывает боковую панель с дополнительными данными по заявке
  const closeAddData = () => {
    // Закрывает боковую панель с дополнительными данными по заявке
    setAddBidId(null);
    setIsAddDrawer(false);
  };

  const get_field_placeholder = (id) => {
    switch (id) {
      case "bid_id":
        return "ID";
      case "dates":
        return "Дата создания";
      case "company_name":
        return "Компания";
      case "object_name":
        return "Объект";
      case "manager":
        return "Менеджер";
      case "bill_number":
        return "Номер счета";
      case "stage_status":
        return "Этап";
      case "pay_status":
        return "Счёт";
      case "type":
        return "Тип";
      case "protect_status":
        return "ЗП и Р";
      case "comment":
        return "Комментарий";
      case "company_id":
        return "ID компании";
      default:
        return "";
    }
  };

  // COMPONENT_DATA

  // Устанавиливаем колонки таблицы заявок
  const columns = select
    ? [
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
                fontsize: "12px",
              }}
              onChange={(e) => update_filters("bid_id", e.target.value)}
              value={filter["bid_id"]}
              placeholder={get_field_placeholder("bid_id")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("bid_id")}
            />
          ),
          dataIndex: "id",
          key: "id",
          width: 70,
          align: "left",
          render: (e, v) => (
            <div className={style.id__cont}>
              <div
                style={{
                  fontSize: "12px",
                  color:
                    user?.user?.id === v.curator_id ? "#5099ff" : "#253e5d",
                  fontWeight: 600,
                }}
                onClick={(_) =>
                  window.open(
                    // `http://${RELEASE ? PRODUCTAPPURL : DEVELOPMENTAPPURL}/newsales?page=bid&id=${e}&status=true&ext_id=${data.id}`,
                    `http://${window.location.hostname}/sales?page=bid&id=${e}&status=true&ext_id=${data.id}`,
                    "_blank",
                  )
                }
                class={"link"}
                bidid={e}
              >
                {e}
              </div>
            </div>
          ),
        },
        {
          title: (_) => (
            <DateDOM
              size={"small"}
              dates={filter["dates"]}
              onChange={update_filters}
              title={get_field_placeholder("dates")}
              type={"dates"}
            />
          ),
          dataIndex: "date",
          key: "date",
          width: 290,
          align: "center",
          render: (e) => (
            <div className={style.table__item__name}>{get_date_by_unix(e)}</div>
          ),
        },
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
              }}
              onChange={(e) => update_filters("company_name", e.target.value)}
              value={filter["company_name"]}
              placeholder={get_field_placeholder("company_name")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("company_name")}
            />
          ),
          dataIndex: "company_name",
          key: "company_name",
          width: 150,
          render: (e, v) => (
            <div
              className={style.table__item__name}
              onClick={(_) =>
                setCurrent({ page: "passport", data: { id: v.org_id } })
              }
            >
              {getHighlightedText(e, filter.company_name)}
            </div>
          ),
        },
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
              }}
              onChange={(e) => update_filters("object_name", e.target.value)}
              value={filter["object_name"]}
              placeholder={get_field_placeholder("object_name")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("object_name")}
            />
          ),
          dataIndex: "object",
          key: "object",
          width: 150,
          render: (e) => (
            <div className={style.table__item__name}>
              {getHighlightedText(e, filter.object_name)}
            </div>
          ),
        },
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
              }}
              onChange={(e) => update_filters("manager", e.target.value)}
              value={filter["manager"]}
              placeholder={get_field_placeholder("manager")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("manager")}
            />
          ),
          dataIndex: "username",
          key: "username",
          width: 120,
          render: (e, v) => (
            <div>
              <Tooltip title={`Куратор: ${v.curatorname}`}>
                <div className={style.table__item__name}>
                  {getHighlightedText(e, filter.manager)}
                </div>
              </Tooltip>
            </div>
          ),
        },
        {
          title: (_) => (
            <Select
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
                fontWeight: "normal",
              }}
              onChange={(e) => update_filters("pay_status", e)}
              value={filter["pay_status"]}
              placeholder={get_field_placeholder("pay_status")}
              options={select[convert_itemName_to_selectName("pay_status")].map(
                (el) => el,
              )}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("pay_status")}
            />
          ),
          dataIndex: "pay_status",
          key: "pay_status",
          align: "center",
          width: 100,
          render: (e) => (
            <div className={style.table__item__name}>
              <PayOfferDom complete={e} />
            </div>
          ),
        },
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
              }}
              onChange={(e) => update_filters("bill_number", e.target.value)}
              value={filter["bill_number"]}
              placeholder={get_field_placeholder("bill_number")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("bill_number")}
            />
          ),
          dataIndex: "bill_number",
          key: "bill_number",
          width: 140,
          align: "center",
          render: (e) => (
            <div className={style.table__item__name}>
              {getHighlightedText(e, filter.bill_number)}
            </div>
          ),
        },
        {
          title: (_) => (
            <Select
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
                fontWeight: "normal",
              }}
              onChange={(e) => update_filters("stage_status", e)}
              value={filter["stage_status"]}
              placeholder={get_field_placeholder("stage_status")}
              options={select[
                convert_itemName_to_selectName("stage_status")
              ].map((el) => el)}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("stage_status")}
            />
          ),
          dataIndex: "stage_id",
          key: "stage_id",
          width: 150,
          align: "left",
          render: (e, v) => get_role_tag(e),
        },
        {
          title: (_) => (
            <Select
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
                fontWeight: "normal",
              }}
              onChange={(e) => update_filters("type", e)}
              value={filter["type"]}
              placeholder={get_field_placeholder("type")}
              options={select[convert_itemName_to_selectName("type")].map(
                (el) => el,
              )}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("type")}
            />
          ),
          dataIndex: "type_status",
          key: "type_status",
          align: "center",
          width: 150,
          render: (type) => (
            <div className={style.table__item__name}>
              <TypeOfOfferDOM type={type} />
            </div>
          ),
        },
        {
          title: (_) => (
            <Select
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
                fontWeight: "normal",
              }}
              onChange={(e) => update_filters("protect_status", e)}
              value={filter["protect_status"]}
              placeholder={get_field_placeholder("protect_status")}
              options={select[
                convert_itemName_to_selectName("protect_status")
              ].map((el) => el)}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("protect_status")}
            />
          ),
          dataIndex: "protection_project",
          key: "protection_project",
          width: 150,
          align: "center",
          render: (e) => <ProtectionOfferDom protect={e} />,
        },
        {
          title: (_) => (
            <Input
              style={{
                width: "100%",
                margin: "10px 0",
                textAlign: "center",
              }}
              onChange={(e) => update_filters("comment", e.target.value)}
              value={filter["comment"]}
              placeholder={get_field_placeholder("comment")}
              size={"small"}
              allowClear
              enterButton="Search"
              onClear={(_) => onClearF("comment")}
            />
          ),
          dataIndex: "comment",
          key: "comment",
          width: 150,
          render: (e, v) => <div>{e}</div>,
          align: "center",
        },
        {
          title: (_) => <div className={style.table__title}>Список</div>,
          dataIndex: "comment",
          key: "comment",
          width: 60,
          render: (e, v) => (
            <div style={{ padding: "5px" }}>
              <Tooltip
                placement="leftTop"
                title={<PositionList bidId={v.id} _token={_token} />}
              >
                <Tag color={"magenta"}>{v.models_count}</Tag>
              </Tooltip>
            </div>
          ),
          align: "center",
        },
        {
          title: (_) => <div className={style.table__title}>Файлы</div>,
          dataIndex: "file_link",
          key: "file_link",
          width: 60,
          align: "center",
          render: (e, v) =>
            e ? (
              <div>
                <DownloadOutlined
                  style={{ fontSize: "16px", color: "#5099ff" }}
                  onClick={(_) => openFiles(v.id)}
                />
              </div>
            ) : (
              ""
            ),
        },
      ]
        .map((el) => {
          let visible = visibleColumns.find((e) => e.id === el.key).visible;
          return visible ? el : null;
        })
        .filter((element) => element !== null)
    : [];

  // RENDER
  if (!select && !bids) return null;

  return (
    select && (
      <div className={style.main__menu}>
        <Drawer
          title={`ID ${addBidId}`}
          placement={"right"}
          onClose={closeAddData}
          open={isAddDrawer}
          key={"right_a"}
        >
          <PositionList bidId={addBidId} _token={_token} />
        </Drawer>

        <div className={style.overhead}>
          <OfferListHeader
            openFilter={openFilter}
            setOpenFilter={setOpenFilter}
            filter={filter}
            setCurrent={setCurrent}
            setFilters={setFilter}
            onClearF={onClearF}
            update_filters={update_filters}
            select={select}
            id={data.id}
            list={data.list}
          />
          <div className={style.paginator__cont}>
            <PaginationDOM
              page={filter.page}
              setPage={(p) => update_filters("page", p)}
              limit={filter.limit}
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
          </div>
        </div>
        <div className={style.table__container}>
          <Table
            loading={load}
            style={{ padding: "0 20px" }}
            dataSource={bids ? bids.map((el) => ({ ...el, key: el.id })) : []}
            columns={columns}
            rowClassName={(record, index) =>
              index % 2 === 0 ? "table-row-light" : "table-row-dark"
            }
            pagination={false}
            scroll={{ y: tableHeight }}
            sticky={{
              offsetHeader: 75,
            }}
            size={"small"}
            bordered={true}
            onRow={(record, rowIndex) => {
              return {
                onDoubleClick: (event) => {
                  openBid(event);
                }, // click row
              };
            }}
          />
        </div>
        <Drawer
          title={`Файлы`}
          placement="right"
          onClose={(_) => setIsFilesOpen(!isFilesOpen)}
          open={isFilesOpen}
          key={"right_f"}
          style={{ margin: "30px 0" }}
        >
          <Files bid_id={currentBidId} _token={_token} />
        </Drawer>
      </div>
    )
  );
};

export default MainOFFERLIST;
