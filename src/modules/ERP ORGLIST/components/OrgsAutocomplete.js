import React, { useEffect, useState, useCallback } from "react";
import { ConfigProvider, Select } from "antd";
import { PRODMODE } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from ".//styles/general.module.css";

// Функция debounce
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
}

const OrgsAutocomplete = ({
  disabled,
  onSelect,
  value,
  optionsName,
  _token,
  status,
  customFields,
  placeholder,
}) => {
  const [loading, setLoading] = useState(PRODMODE);
  const { Option } = Select;
  const [options, setOptions] = useState([]);

  // Функция для получения данных для селекта
  const get_selects = async (searchText, name) => {
    console.log("I have optionsName:", optionsName);
    console.log("I have name:", name);
    if (!name) return;
    const API_URL = "/api/sales/orgsselects";
    try {
      setLoading(true);
      let format_data = {
        _token,
        data: {
          [`${name}`]: searchText,
        },
      };
      if (customFields && customFields.length > 0) {
        customFields.forEach((attr) => {
          const key = Object.keys(attr)[0];
          const value = attr[key];
          format_data.data[key] = value;
        });
      }

      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response && setOptions(selects_response.data.selects[`${name}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  // useEffect для первоначальной загрузки данных
  useEffect(() => {
    PRODMODE && get_selects(value, optionsName);
  }, []);

  // Функция для обработки поиска с debounce
  const handleSearch = useCallback(
    debounce(async (searchText) => {
      PRODMODE && get_selects(searchText, optionsName);
    }, 500),
    [],
  );

  const localTheme = {
    components: {
      Select: {},
    },
  };

  return (
    <ConfigProvider>
      <Select
        showSearch
        status={status ? "error" : ""}
        defaultActiveFirstOption={false}
        filterOption={false}
        onSearch={handleSearch}
        placeholder={placeholder}
        onChange={onSelect}
        allowClear
        notFoundContent={null}
        value={value === 0 ? null : value}
        style={{
          width: "280px",
          textAlign: "left",
          color: "#000000e0 !important",
        }}
        loading={loading}
        size={"middle"}
        disabled={disabled}
      >
        {" "}
        {options
          ? options.map((item) => (
              <Option key={item.key} value={item.value} label={item.label}>
                {" "}
                {item.label}{" "}
              </Option>
            ))
          : []}{" "}
      </Select>{" "}
    </ConfigProvider>
  );
};

export default OrgsAutocomplete;

/*
import { ConfigProvider, Select } from "antd";
import React, { useEffect, useState } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from ".//styles/general.module.css";

const OrgsAutocomplete = ({
  disabled,
  onSelect,
  value,
  optionsName,
  _token,
  status,
  customFields,
  placeholder,
}) => {
  const [loading, setLoading] = useState(PRODMODE);
  const { Option } = Select;
  const [options, setOptions] = useState([]);

  function debounce(func, delay) {
    let timeout;
    return function (...args) {
      const context = this;
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(context, args), delay);
    };
  }

  const get_selects = async (searchText) => {
    const API_URL = "/api/sales/orgsselects";
    try {
      setLoading(true);
      let format_data = {
        _token,
        data: {
          [`${optionsName}`]: searchText,
        },
      };
      if (customFields && customFields.length > 0) {
        customFields.forEach((attr) => {
          // Получаем ключ и значение из объекта
          const key = Object.keys(attr)[0];
          const value = attr[key];
          format_data.data[key] = value;
        });
      }

      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response &&
        setOptions(selects_response.data.selects[`${optionsName}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    PRODMODE && get_selects(value);
  }, []);
  const handleSearch = async (searchText) => {
    PRODMODE && get_selects(searchText);
  };
  const localTheme = {
    components: {
      Select: {},
    },
  };

  return (
    <ConfigProvider theme={localTheme}>
      <Select
        showSearch
        status={status ? "error" : ""}
        defaultActiveFirstOption={false}
        filterOption={false}
        onSearch={handleSearch}
        placeholder={placeholder}
        onChange={onSelect}
        allowClear
        notFoundContent={null}
        value={value === 0 ? null : value}
        style={{
          width: "280px",
          textAlign: "left",
          color: "#000000e0 !important",
        }}
        loading={loading}
        size={"middle"}
        disabled={disabled}
      >
        {options
          ? options.map((item) => (
              <Option key={item.key} value={item.value} label={item.label}>
                {item.label}
              </Option>
            ))
          : []}
      </Select>
    </ConfigProvider>
  );
};
export default OrgsAutocomplete;
*/
