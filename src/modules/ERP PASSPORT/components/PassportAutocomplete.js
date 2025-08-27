import { ConfigProvider, Select } from "antd";
import React, { useEffect, useState } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from "../styles/general.module.css";

const PassportAutocomplete = ({
  disabled,
  onSelect,
  value,
  optionsName,
  _token,
  status,
  customFields,
  variant = "filled",
}) => {
  const [loading, setLoading] = useState(PRODMODE);
  const { Option } = Select;
  const [options, setOptions] = useState([]);
  const get_selects = async (searchText) => {
    const API_URL = "/api/sales/passportselects";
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
  }, [value]);
  const handleSearch = async (searchText) => {
    PRODMODE && get_selects(searchText);
  };
  const localTheme = {
    components: {
      Select: {
        colorText: "#1676fd",
        colorTextDisabled: "#3d3d3d",
        colorTextDescription: "#1676fd",
        colorTextPlaceholder: "#1676fd",
        colorError: "#1676fd",
      },
    },
  };

  const o = options
    ? options.map((item) => (
        <Option key={item.key} value={item.value} label={item.label}>
          {item.label}
        </Option>
      ))
    : [];
  return (
    <ConfigProvider theme={localTheme}>
      <Select
        showSearch
        status={status ? "error" : ""}
        defaultActiveFirstOption={false}
        filterOption={false}
        onSearch={handleSearch}
        onChange={onSelect}
        notFoundContent={null}
        value={value === 0 ? null : value}
        style={{ fontWeight: "600 !important" }}
        loading={loading}
        variant={variant}
        size={"small"}
        disabled={disabled}
        className={style.slct__passport}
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
export default PassportAutocomplete;
