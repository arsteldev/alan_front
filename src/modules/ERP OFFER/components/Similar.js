import style from "../styles/main.module.css";
import moment from "moment";
import {
  Checkbox,
  Collapse,
  Segmented,
  Select,
  DatePicker,
  Table,
  ConfigProvider,
  InputNumber,
  Tooltip,
  Tag,
  Divider,
  Input,
  Drawer,
  Button,
} from "antd";

import { useDeferredValue, useEffect, useState } from "react";
import TextArea from "antd/es/input/TextArea";
import {
  documentTypeOptions,
  limitsMarks,
  modelsColumns,
  RangesMarks,
  searchStringTypeOptions,
  settingsColumns,
} from "../helpers/similarColumns";
import SimilarCard from "./SimilarCard";
import { globalBuddhistLocale } from "../helpers/configProvaiderHelper";
import Loader from "./Loader";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { theme_1, theme_2, theme_3, theme_4 } from "../../../CONFIG/config";
import {
  DS_SIMILAR_COLUMNS,
  DS_SIMILAR_DATA,
} from "../../../CONFIG/DEFOLTSTATE";

const Similar = ({ data, IS_PROD_MODE }) => {
  // GLOBAL VARIABLE
  const token = document.querySelector('meta[name="csrf-token"]')?.content; //Получаем токен
  const { RangePicker } = DatePicker;

  //DEFAULT STATE
  const [similarData, setSimilarData] = useState([]);
  const [type, setType] = useState("КП и СЧЕТ");
  const [mondatoryAll, setMondatoryAll] = useState(false); //  Только 100% совпадение со спецификацией
  const [proptect, setProtect] = useState(false); //  Учитывать статус защиты проекта
  const [notSelf, setNotSelf] = useState(false); //  Не искать в своих заявках
  const [searchType, setSearchType] = useState("ВЕЗДЕ"); //  Тип поиска подстроки
  const [dates, setDates] = useState([0, 0]); //  Интервал дат
  const [text, setText] = useState(""); //  Поисковая строка
  const [limit, setLimit] = useState(10); //  Количество заявок в результатах
  const [similar, setSimilar] = useState(IS_PROD_MODE ? [] : DS_SIMILAR_DATA); //  Результаты поиска
  const [lastId, setLastId] = useState(0); //  Результаты поиска
  const [range, setRange] = useState(0); //  Результаты поиска
  const [notMatchLimit, setNotMatchLimit] = useState(0); //  Результаты поиска
  /*    const [debouncedInputValue, setDebouncedInputValue] = useState("")              //*/
  const [load, setLoad] = useState(false);
  const [searchCount, setSearchCount] = useState(0);
  const [notCompany, setNotCompany] = useState(0);

  const defaultSimilarAddData = [
    {
      name: "Только 100% совпадение со спецификацией",
      key: 1,
      value: (
        <Checkbox
          checked={mondatoryAll}
          onChange={(v) => setMondatoryAll(v.target.checked)}
        />
      ),
    },
    {
      name: "Учитывать статус защиты проекта",
      key: 2,
      value: (
        <Checkbox
          checked={proptect}
          onChange={(v) => setProtect(v.target.checked)}
        />
      ),
    },
    {
      name: "Не искать среди заявок данной компании",
      key: 3,
      value: (
        <Checkbox
          checked={notCompany}
          onChange={(v) => setNotCompany(v.target.checked)}
        />
      ),
    },
    {
      name: "Не искать в своих заявках",
      key: 9,
      value: (
        <Checkbox
          checked={notSelf}
          onChange={(v) => setNotSelf(v.target.checked)}
        />
      ),
    },
    {
      name: "Искать:",
      key: 4,
      value: (
        <Select
          style={{ width: "160px", textAlign: "left" }}
          size={"small"}
          options={documentTypeOptions}
          value={type}
          onSelect={(v) => setType(v)}
        />
      ),
    },
    {
      name: "Вывести совпадений:",
      key: 5,
      value: (
        <Select
          style={{ width: "160px", textAlign: "left" }}
          size={"small"}
          options={limitsMarks}
          value={limit}
          onSelect={(v) => setLimit(v)}
        />
      ),
    },
    {
      name: (
        <div>
          {"Количественное отклонение: "}
          <Tooltip
            title={
              "Допустимое отклонение количества позиций оборудования в искомой спецификации от количества позиций оборудования в текущей."
            }
          >
            <QuestionCircleOutlined />
          </Tooltip>
        </div>
      ),
      key: 7,
      value: (
        <InputNumber
          min={0}
          size={"small"}
          max={10}
          value={range}
          onChange={setRange}
          changeOnWheel
          style={{ width: "160px" }}
        />
      ),
    },
    {
      name: (
        <div>
          {"Допустимые несовпадения: "}
          <Tooltip
            title={
              "Допустимое количество позиций оборудования в искомой спецификации, отсутствующего в текущей."
            }
          >
            <QuestionCircleOutlined />
          </Tooltip>
        </div>
      ),
      key: 8,
      value: (
        <InputNumber
          min={0}
          size={"small"}
          max={10}
          value={notMatchLimit}
          onChange={setNotMatchLimit}
          changeOnWheel
          style={{ width: "160px" }}
        />
      ),
    },
    {
      name: "Заявка создана в интервале:",
      key: 6,
      value: (
        <ConfigProvider
          locale={globalBuddhistLocale}
          theme={{ components: { DatePicker: { borderRadius: 4 } } }}
        >
          <RangePicker
            format={"DD.MM.YYYY"}
            size={"small"}
            onChange={(_) => {
              setDates(
                _
                  ? [
                      +_[0].startOf("day").format("x"),
                      +_[1].endOf("day").format("x"),
                    ]
                  : [null, null],
              );
            }}
          />{" "}
        </ConfigProvider>
      ),
    },
  ];

  useEffect(() => {
    const searchModels = data?.bid_models
      ? data.bid_models.map((el, index) => {
          return {
            model_id: el.model_id,
            count: el.model_count,
            mandatory_by_model: false,
            mandatory_by_count: false,
            key: index,
            name: el.name,
          };
        })
      : [];
    setSimilarData(searchModels);
  }, [data.bid_models]);
  useEffect(() => {
    const similar_data = async () => {
      const getType = (text) => {
        switch (text) {
          case "КП и СЧЕТ":
            return 0;
          case "КП":
            return 1;
          case "СЧЕТ":
            return 2;
          default:
            return 0;
        }
      };
      const getSearchType = (text) => {
        switch (text) {
          case "ВЕЗДЕ":
            return 1;
          case "В НАЗВАНИИ КОМПАНИИ":
            return 2;
          case "В НАЗВАНИИ ОБЪЕКТА":
            return 3;
          case "В КОММЕНТАРИЯХ":
            return 4;
          default:
            return 0;
        }
      };
      setLoad(true);
      let similar_res = await PROD_AXIOS_INSTANCE.post(
        `/sales/data/getsimilarbid`,
        {
          bid_id: data?.bid?.id,
          _token: token,
          data: {
            type: getType(type),
            protection_project: proptect
              ? data.bid.properties.protection_project
              : 0,
            bid_models: similarData,
            mondatoryAll,
            notMe: notSelf,
            searchType: getSearchType(searchType),
            dates,
            searchText: text,
            limit,
            range,
            notMatchLimit,
            notCompany,
          },
        },
      );
      if (similar_res) {
        setLoad(false);
        setSimilar(similar_res.data.data.bids);
        setSearchCount(similar_res.data.data.count_match);
      }
    };
    const delayInputTimeoutId = setTimeout(() => {
      IS_PROD_MODE && similarData.length > 1 && similar_data();
    }, 1000);
    return () => clearTimeout(delayInputTimeoutId);
  }, [
    dates,
    type,
    mondatoryAll,
    proptect,
    notSelf,
    searchType,
    similarData,
    text,
    limit,
    range,
    notMatchLimit,
    notCompany,
  ]);

  //ACTIONS
  const change = (value, id, type) => {
    const newData = similarData.slice();
    if (type === "model") {
      newData.find((el) => {
        if (el.model_id === id) {
          el.mandatory_by_model = value.target.checked;
        }
      });
    } else if (type === "count") {
      newData.find((el) => {
        if (el.model_id === id) {
          el.mandatory_by_count = value.target.checked;
        }
      });
    }
    setSimilarData(newData);
  };

  const D = ({ bid }) => {
    return (
      <div className={style.similar__card__subcont__item}>
        <div className={style.similar__text__title}>
          {bid.org_name}
          <a
            style={{ fontSize: "12px", marginLeft: "10px" }}
            href={`/newsales/offers/${bid.id}`}
          >
            {"  ID " + bid.id}
          </a>
        </div>
        <Tooltip title={bid.object}>
          <div>
            <b>Объект: </b>
            {bid.object}
          </div>
        </Tooltip>
        <div>
          <b>Город: </b>
          {bid.towns}
        </div>
        <div>
          <b>Заявка от: </b>
          {bid.user}
        </div>
        <div
          className={style.similar__text__data}
        >{`Дата: ${moment(bid.date * 1000).format("DD.MM.YYYY")}`}</div>
      </div>
    );
  };
  const S = ({ bid }) => {
    const models = bid?.models
      ? bid.models
          .sort(function (a, b) {
            return b.model_match - a.model_match;
          })
          .map((el) => {
            return (
              <div style={{ margin: "0 5px" }}>
                <Tag
                  icon={
                    <Tag className={style.similar__tag}>{el.model_count}</Tag>
                  }
                  color={el.model_match ? "green" : "blue"}
                >
                  {el.name}
                </Tag>
              </div>
            );
          })
      : [];
    return <div className={style.similar__card__models__cont}>{models}</div>;
  };

  const similarDOM = similar
    ? similar.map((el, index) => {
        return {
          data: <D bid={el.bid} />,
          value: <S bid={el.bid} />,
        };
      })
    : null;
  const [childrenDrawer, setChildrenDrawer] = useState(false);

  const onChildrenDrawerClose = () => {
    setChildrenDrawer(false);
  };

  return (
    <div
      style={{ userSelect: "none", overflow: "auto", paddingBottom: "50px" }}
    >
      <ConfigProvider theme={theme_1}>
        <div className={style.position__one}>
          <div style={{ padding: "0", width: "100%" }}>
            <Table
              columns={settingsColumns}
              dataSource={defaultSimilarAddData}
              pagination={false}
              size={"small"}
              showHeader={false}
            />
          </div>
          <div style={{ margin: "20px 0 0", width: "100%" }}>
            <Table
              columns={modelsColumns(change)}
              dataSource={similarData}
              pagination={false}
              size={"small"}
              scroll={{
                y: 200,
              }}
            />
          </div>
        </div>
        <div className={style.similar__tab__container}>
          <Input
            style={{ width: "350px", margin: "0 0 10px" }}
            placeholder={"Введите поисковый запрос..."}
            value={text}
            onChange={(t) => setText(t.target.value)}
          />
          <div style={{ margin: "10px auto" }}>
            <Segmented
              options={searchStringTypeOptions}
              size={"small"}
              value={searchType}
              onChange={(value) => {
                setSearchType(value); // string
              }}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <Button onClick={(_) => setChildrenDrawer(true)}>
              НАЙТИ ПОХОЖИЕ ЗАЯВКИ
            </Button>
          </div>
        </div>
        <Drawer
          title={`Совпадений: найдено ${searchCount || 0} / показано ${similarDOM.length || 0}`}
          width={600}
          style={{ margin: "30px 0" }}
          onClose={onChildrenDrawerClose}
          open={childrenDrawer}
        >
          <div style={{ marginBottom: "40px" }}>
            <Table
              loading={load}
              dataSource={similarDOM}
              columns={DS_SIMILAR_COLUMNS}
              pagination={false}
              size={"small"}
              showHeader={false}
              bordered={false}
            />
          </div>
        </Drawer>
      </ConfigProvider>
    </div>
  );
};

export default Similar;
