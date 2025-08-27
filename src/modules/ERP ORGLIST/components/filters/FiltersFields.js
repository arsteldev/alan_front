import { ConfigProvider, Input, Select, Tooltip } from "antd";
import React, { useState } from "react";

import { PRODMODE } from "../../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../../API/API";

export const IdField = ({ update_filters, filters, _token }) => {
  const [loading, setLoading] = useState(false);
  const { Option } = Select;
  const get_selects = async (searchText, item) => {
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
      selects_response && setOptions(selects_response.data.selects[`${item}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  function debounce(func, delay) {
    let timeout;
    return function (...args) {
      const context = this;
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(context, args), delay);
    };
  }
  const handleSearch = debounce(async (searchText) => {
    PRODMODE && get_selects(searchText, "id");
  }, 500);
  const [options, setOptions] = useState([]);

  return (
    <div>
      <ConfigProvider>
        <Select
          showSearch
          defaultActiveFirstOption={false}
          optionLabelProp={"value"}
          filterOption={false}
          onSearch={handleSearch}
          placeholder={"ID"}
          onChange={(e) => update_filters("id", e)}
          allowClear
          notFoundContent={null}
          value={filters["id"] === 0 ? null : filters["id"]}
          style={{
            width: "100%",
          }}
          loading={loading}
          size={"small"}
          disabled={false}
          dropdownStyle={{ width: 400 }}
        >
          {" "}
          {options
            ? options.map((item) => (
                <Option key={item.key} value={item.value} label={item.label}>
                  {item.label}
                </Option>
              ))
            : []}{" "}
        </Select>{" "}
      </ConfigProvider>
    </div>
  );
};

export const NameField = ({ update_filters, filters, _token, onClearF }) => {
  return (
    <div>
      <Input
        style={{
          width: "100%",
          fontWeight: 600,
          textAlign: "center",
        }}
        onChange={(e) => update_filters("name", e.target.value)}
        value={filters["name"]}
        placeholder={"Наименование"}
        size={"small"}
        onClear={(_) => onClearF("name")}
        allowClear
        enterbutton="Search"
      />
    </div>
  );
};

export const InnField = ({ update_filters, filters, _token, onClearF }) => {
  return (
    <div>
      <Input
        style={{
          width: "100%",
          fontWeight: 600,
          textAlign: "center",
        }}
        onChange={(e) => update_filters("inn", e.target.value)}
        value={filters["inn"]}
        placeholder={"ИНН"}
        size={"small"}
        onClear={(_) => onClearF("inn")}
        allowClear
        enterbutton="Search"
      />
    </div>
  );
};

export const RegionField = ({ update_filters, filters, _token, onClearF }) => {
  return (
    <div>
      <Input
        style={{
          width: "100%",
          fontWeight: 600,
          textAlign: "center",
        }}
        onChange={(e) => update_filters("regions", e.target.value)}
        value={filters["regions"]}
        placeholder={"Регион"}
        size={"small"}
        onClear={(_) => onClearF("regions")}
        allowClear
        enterbutton="Search"
      />
    </div>
  );
};

export const TownField = ({ update_filters, filters, _token, onClearF }) => {
  return (
    <div>
      <Input
        style={{
          width: "100%",
          fontWeight: 600,
          textAlign: "center",
        }}
        onChange={(e) => update_filters("towns", e.target.value)}
        value={filters["towns"]}
        placeholder={"Город"}
        size={"small"}
        onClear={(_) => onClearF("towns")}
        allowClear
        enterbutton="Search"
      />
    </div>
  );
};

export const CuratorField = ({ update_filters, filters, _token }) => {
  const [loading, setLoading] = useState(false);
  const { Option } = Select;
  const get_selects = async (searchText, item) => {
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
      selects_response && setOptions(selects_response.data.selects[`${item}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  function debounce(func, delay) {
    let timeout;
    return function (...args) {
      const context = this;
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(context, args), delay);
    };
  }
  const handleSearch = debounce(async (searchText) => {
    PRODMODE && get_selects(searchText, "curators");
  }, 500);
  const [options, setOptions] = useState([]);

  return (
    <div>
      <ConfigProvider>
        <Select
          showSearch
          defaultActiveFirstOption={false}
          optionLabelProp={"label"}
          filterOption={false}
          onSearch={handleSearch}
          placeholder={"Куратор"}
          onChange={(e) => update_filters("curators", e)}
          allowClear
          notFoundContent={null}
          value={filters["curators"] === 0 ? null : filters["curators"]}
          style={{
            width: "100%",
          }}
          loading={loading}
          size={"small"}
          disabled={false}
          dropdownStyle={{ width: 400 }}
        >
          {" "}
          {options
            ? options.map((item) => (
                <Option key={item.key} value={item.value} label={item.label}>
                  {item.label}
                </Option>
              ))
            : []}{" "}
        </Select>{" "}
      </ConfigProvider>
    </div>
  );
};
