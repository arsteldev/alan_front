import style from "../orglist.module.css";
import { ConfigProvider, Input, Space, Select, Switch, Tooltip } from "antd";
import {
  AudioOutlined,
  BarcodeOutlined,
  ContactsOutlined,
  CrownOutlined,
  EnvironmentOutlined,
  FieldTimeOutlined,
  FolderAddOutlined,
  FundOutlined,
  GlobalOutlined,
  HomeOutlined,
  InfoCircleOutlined,
  MailOutlined,
  OrderedListOutlined,
  PhoneOutlined,
  PlusOutlined,
  SearchOutlined,
  TranslationOutlined,
  TruckOutlined,
  UserOutlined,
} from "@ant-design/icons";
import InForm from "./InForm";
import TagsPanel from "./TagsPanel";
import React, { useCallback, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { PRODMODE } from "../../../CONFIG/config";
import { DS_ORGS_MENU_ITEMS } from "../../../CONFIG/DEFOLTSTATE";
import { debounce } from "lodash";

const { Option } = Select;

const DS_ORGS_MENU_ITEMS1 = [
  {
    label: (
      <Tooltip title={"Наименование"}>
        <div>
          <TranslationOutlined />
        </div>
      </Tooltip>
    ),
    value: "name",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Наименование",
  },
  {
    label: (
      <Tooltip title={"ID"}>
        <div>ID</div>
      </Tooltip>
    ),
    value: "id",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "ID",
  },
  {
    label: (
      <Tooltip title={"ИНН"}>
        <div>
          <BarcodeOutlined />
        </div>
      </Tooltip>
    ),
    value: "inn",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "ИНН",
  },
  {
    label: (
      <Tooltip title={"Куратор"}>
        <div>
          <UserOutlined />
        </div>
      </Tooltip>
    ),
    value: "curators",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Куратор",
  },
  {
    label: (
      <Tooltip title={"Компания"}>
        <div>
          <HomeOutlined />
        </div>
      </Tooltip>
    ),
    value: "companies",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Компания",
  },
  {
    label: (
      <Tooltip title={"Регион"}>
        <div>
          <GlobalOutlined />
        </div>
      </Tooltip>
    ),
    value: "regions",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Регион",
  },
  {
    label: (
      <Tooltip title={"Город"}>
        <div>
          <EnvironmentOutlined />
        </div>
      </Tooltip>
    ),
    value: "towns",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Город",
  },
  {
    label: (
      <Tooltip title={"Адрес"}>
        <div>
          <TruckOutlined />
        </div>
      </Tooltip>
    ),
    value: "address",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Адрес",
  },
  {
    label: (
      <Tooltip title={"Профиль"}>
        <div>
          <InfoCircleOutlined />
        </div>
      </Tooltip>
    ),
    value: "profiles",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Профиль",
  },
  {
    label: (
      <Tooltip title={"Контактное лицо"}>
        <div>
          <ContactsOutlined />
        </div>
      </Tooltip>
    ),
    value: "contact_user",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Контактное лицо",
  },
  {
    label: (
      <Tooltip title={"Статус цен"}>
        <div>
          <FundOutlined />
        </div>
      </Tooltip>
    ),
    value: "price_statuses",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Статус цен",
  },
  {
    label: (
      <Tooltip title={"Списки"}>
        <div>
          <OrderedListOutlined />
        </div>
      </Tooltip>
    ),
    value: "rate_lists",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Списки",
  },
  {
    label: (
      <Tooltip title={"Cтатус"}>
        <div>
          <CrownOutlined />
        </div>
      </Tooltip>
    ),
    value: "client_statuses",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Cтатус",
  },
  {
    label: (
      <Tooltip title={"Профессиональный звук"}>
        <div>
          <AudioOutlined />
        </div>
      </Tooltip>
    ),
    value: "profsound",
    type1: "select",
    type2: "select",
    searchType: "type1",
    placeholder: "Профессиональный звук",
  },
  {
    label: (
      <Tooltip title={"Телефон"}>
        <div>
          <PhoneOutlined />
        </div>
      </Tooltip>
    ),
    value: "phone",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Телефон",
  },
  {
    label: (
      <Tooltip title={"Email"}>
        <div>
          <MailOutlined />
        </div>
      </Tooltip>
    ),
    value: "email",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Email",
  },
  {
    label: (
      <Tooltip title={"Веб сайт"}>
        <div>
          <GlobalOutlined />
        </div>
      </Tooltip>
    ),
    value: "site",
    type1: "autocomplete",
    type2: "input",
    searchType: "type1",
    placeholder: "Веб сайт",
  },
  {
    label: (
      <Tooltip title={"Создание"}>
        <div>
          <FolderAddOutlined />
        </div>
      </Tooltip>
    ),
    value: "created_date",
    type1: "range",
    type2: "range",
    searchType: "type1",
    placeholder: ["Создана от", "Создана до"],
  },
  {
    label: (
      <Tooltip title={"Обновление"}>
        <div>
          <FieldTimeOutlined />
        </div>
      </Tooltip>
    ),
    value: "active_date",
    type1: "range",
    type2: "range",
    searchType: "type1",
    placeholder: ["Обновлена от", "Обновлена до"],
  },
];

const FilterNameComponent = ({
  get_selects,
  update_filters,
  filters,
  options,
  loading,
}) => {
  // Получаем дефолтное значение типа поискового поля
  const defaultSearchType = localStorage.getItem("sales_orgfilterconfig_name");

  // Устанавливаем тип поискового полля в локальный стейт
  const [searchType, setSearchType] = useState(
    defaultSearchType ? defaultSearchType : "type2",
  );

  // Устанавливает тип поиска для компонента, записывает в локальное хранилище
  const updateSearchType = (checked) => {
    const nameFieldSearchType = checked ? "type2" : "type1";
    setSearchType(nameFieldSearchType);
    localStorage.setItem("sales_orgfilterconfig_name", nameFieldSearchType);
  };

  // Поиск списка значений, подходящих под строку запроса (с задержкой)
  const handleSearch = debounce(async (searchText) => {
    PRODMODE && get_selects(searchText, "name");
  }, 500);

  return (
    <div className={style.field__box}>
      <Space.Compact>
        <Select
          value={searchType === "type2"}
          style={{
            width: "120px",
            textAlign: "left",
            color: "#000000e0 !important",
          }}
          options={[
            { label: "Автопоиск", value: true },
            { label: "Совпадения", value: false },
          ]}
          onChange={(e) => updateSearchType(e)}
        />
        {searchType === "type1" && (
          <Input
            style={{
              width: "200px",
              textAlign: "center",
              marginRight: "10px",
            }}
            onChange={(e) =>
              update_filters("name", {
                type: "coincidence",
                value: e.target.value,
              })
            }
            value={filters["name"].value}
            placeholder={"Наименование"}
            size={"middle"}
            allowClear
            enterbutton="Search"
          />
        )}

        {searchType === "type2" && (
          <ConfigProvider>
            <Select
              showSearch
              defaultActiveFirstOption={false}
              filterOption={false}
              onSearch={handleSearch}
              placeholder={"Наименование"}
              onChange={(e) =>
                update_filters("name", { type: "accurate", value: e })
              }
              allowClear
              notFoundContent={null}
              value={
                filters["name"]?.value === 0 ? null : filters["name"]?.value
              }
              style={{
                width: "250px",
                marginRight: "10px",
                textAlign: "left",
                color: "#000000e0 !important",
              }}
              loading={loading}
              size={"middle"}
              disabled={false}
            >
              {options
                ? options.map((item) => (
                    <Option
                      key={item.key}
                      value={item.value}
                      label={item.label}
                    >
                      {item.label}
                    </Option>
                  ))
                : []}
            </Select>
          </ConfigProvider>
        )}
      </Space.Compact>
    </div>
  );
};

const FilterIdComponent = ({
  get_selects,
  update_filters,
  filters,
  options,
  loading,
}) => {
  // Получаем дефолтное значение типа поискового поля
  const defaultSearchType = localStorage.getItem("sales_orgfilterconfig_id");

  // Устанавливаем тип поискового полля в локальный стейт
  const [searchType, setSearchType] = useState(
    defaultSearchType ? defaultSearchType : "type2",
  );

  // Устанавливает тип поиска для компонента, записывает в локальное хранилище
  const updateSearchType = (checked) => {
    const nameFieldSearchType = checked ? "type2" : "type1";
    setSearchType(nameFieldSearchType);
    localStorage.setItem("sales_orgfilterconfig_id", nameFieldSearchType);
  };

  // Поиск списка значений, подходящих под строку запроса (с задержкой)
  const handleSearch = debounce(async (searchText) => {
    PRODMODE && get_selects(searchText, "id");
  }, 500);

  return (
    <div className={style.field__box}>
      <ConfigProvider>
        <Space.Compact>
          <Select
            value={searchType === "type2"}
            style={{
              width: "120px",
              textAlign: "left",
              color: "#000000e0 !important",
            }}
            options={[
              { label: "Автопоиск", value: true },
              { label: "Совпадения", value: false },
            ]}
            onChange={(e) => updateSearchType(e)}
          />
          {searchType === "type2" && (
            <Select
              showSearch
              defaultActiveFirstOption={false}
              filterOption={false}
              onSearch={handleSearch}
              placeholder={"ID"}
              onChange={(e) =>
                update_filters("id", { type: "accurate", value: e })
              }
              allowClear
              notFoundContent={null}
              value={filters["id"]?.value === 0 ? null : filters["id"]?.value}
              style={{
                width: "250px",
                marginRight: "10px",
                textAlign: "left",
                color: "#000000e0 !important",
              }}
              loading={loading}
              size={"middle"}
              disabled={false}
            >
              {options
                ? options.map((item) => (
                    <Option
                      key={item.key}
                      value={item.value}
                      label={item.label}
                    >
                      {item.label}
                    </Option>
                  ))
                : []}
            </Select>
          )}
          {searchType === "type1" && (
            <Input
              style={{
                width: "250px",
                textAlign: "center",
                marginRight: "10px",
              }}
              onChange={(e) =>
                update_filters("id", {
                  type: "coincidence",
                  value: e.target.value,
                })
              }
              value={filters["id"].value}
              placeholder={"ID"}
              size={"middle"}
              allowClear
              enterbutton="Search"
            />
          )}
        </Space.Compact>
      </ConfigProvider>
    </div>
  );
};

const FilterInnComponent = ({
  get_selects,
  update_filters,
  filters,
  options,
  loading,
}) => {
  // Получаем дефолтное значение типа поискового поля
  const defaultSearchType = localStorage.getItem("sales_orgfilterconfig_inn");

  // Устанавливаем тип поискового полля в локальный стейт
  const [searchType, setSearchType] = useState(
    defaultSearchType ? defaultSearchType : "type2",
  );

  // Устанавливает тип поиска для компонента, записывает в локальное хранилище
  const updateSearchType = (checked) => {
    const nameFieldSearchType = checked ? "type2" : "type1";
    setSearchType(nameFieldSearchType);
    localStorage.setItem("sales_orgfilterconfig_inn", nameFieldSearchType);
  };

  // Поиск списка значений, подходящих под строку запроса (с задержкой)
  const handleSearch = debounce(async (searchText) => {
    PRODMODE && get_selects(searchText, "inn");
  }, 500);

  return (
    <div className={style.field__box}>
      <ConfigProvider>
        <Space.Compact>
          <Select
            value={searchType === "type2"}
            style={{
              width: "120px",
              textAlign: "left",
              color: "#000000e0 !important",
            }}
            options={[
              { label: "Автопоиск", value: true },
              { label: "Совпадения", value: false },
            ]}
            onChange={(e) => updateSearchType(e)}
          />
          {searchType === "type2" && (
            <Select
              showSearch
              defaultActiveFirstOption={false}
              filterOption={false}
              onSearch={handleSearch}
              placeholder={"ИНН"}
              onChange={(e) =>
                update_filters("inn", { type: "accurate", value: e })
              }
              allowClear
              notFoundContent={null}
              value={filters["inn"]?.value === 0 ? null : filters["inn"]?.value}
              style={{
                width: "250px",
                marginRight: "10px",
                textAlign: "left",
                color: "#000000e0 !important",
              }}
              loading={loading}
              size={"middle"}
              disabled={false}
            >
              {options
                ? options.map((item) => (
                    <Option
                      key={item.key}
                      value={item.value}
                      label={item.label}
                    >
                      {item.label}
                    </Option>
                  ))
                : []}
            </Select>
          )}
          {searchType === "type1" && (
            <Input
              style={{
                width: "250px",
                textAlign: "center",
                marginRight: "10px",
              }}
              onChange={(e) =>
                update_filters("inn", {
                  type: "coincidence",
                  value: e.target.value,
                })
              }
              value={filters["inn"].value}
              placeholder={"ИНН"}
              size={"middle"}
              allowClear
              enterbutton="Search"
            />
          )}
        </Space.Compact>
      </ConfigProvider>
    </div>
  );
};

const FilterPanel = ({ filters, update_filters, _token }) => {
  const getOptionsObject = (data) => {
    return data.reduce((acc, item) => {
      acc[item.value] = [];
      return acc;
    }, {});
  };
  const updateProperty = (propertyName, newArray) => {
    setOptions((prevState) => {
      const newState = { ...prevState };
      newState[propertyName] = newArray;
      return newState;
    });
  };
  const get_selects = async (searchText, item) => {
    if (!segmentedItem) return;
    const API_URL = "/api/sales/orgsselects";
    try {
      setLoading(true);
      let format_data = {
        _token,
        data: {
          [`${item}`]: searchText,
          filters,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response &&
        updateProperty(item, selects_response.data.selects[`${item}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const [loading, setLoading] = useState(false);
  const [segmentedItem, setSegmentedItem] = useState(
    DS_ORGS_MENU_ITEMS[0].value,
  );

  const [options, setOptions] = useState(getOptionsObject(DS_ORGS_MENU_ITEMS));

  return (
    <div className={style.filter__panel__item}>
      <FilterNameComponent
        options={options["name"]}
        filters={filters}
        loading={loading}
        update_filters={update_filters}
        get_selects={get_selects}
      />
      <FilterIdComponent
        options={options["id"]}
        filters={filters}
        loading={loading}
        update_filters={update_filters}
        get_selects={get_selects}
      />
      <FilterInnComponent
        options={options["inn"]}
        filters={filters}
        loading={loading}
        update_filters={update_filters}
        get_selects={get_selects}
      />
    </div>
  );
};

export default FilterPanel;
