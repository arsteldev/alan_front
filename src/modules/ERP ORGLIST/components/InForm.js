import { ConfigProvider, Input, Select } from "antd";
import React, { useCallback, useEffect } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { DateDOM } from "./DateDom";

function debounce(func, delay) {
  let timeout;
  return function (...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
}

const InForm = ({
  type,
  segmentedItem,
  update_filters,
  filters,
  onClearF,
  select,
  _token,
  options,
  get_selects,
  loading,
}) => {
  const { Option } = Select;

  console.log(segmentedItem);

  // Функция для обработки поиска с debounce
  const handleSearch = useCallback(
    debounce(async (searchText) => {
      PRODMODE && get_selects(searchText, segmentedItem);
    }, 500),
    [segmentedItem], // Добавление зависимости
  );

  // Функция для получения данных для селекта

  useEffect(() => {
    PRODMODE && get_selects(filters[segmentedItem], segmentedItem);
  }, []);

  /*  useEffect(() => {
      setOptions([]); // Очищаем options при смене segmentedItem
    }, [segmentedItem]);*/

  return (
    <div>
      {type === "input" && (
        <Input
          style={{
            width: "400px",
            textAlign: "center",
            marginRight: "10px",
          }}
          onChange={(e) => update_filters(segmentedItem, e.target.value)}
          value={filters[segmentedItem]}
          placeholder={segmentedItem.placeholder}
          size={"middle"}
          onClear={(_) => onClearF(segmentedItem)}
          allowClear
          enterbutton="Search"
        />
      )}

      {type === "select" && (
        <Select
          style={{
            width: "400px",
            textAlign: "center",
            marginRight: "10px",
          }}
          onChange={(e) => update_filters(segmentedItem, e)}
          value={filters[segmentedItem]}
          placeholder={segmentedItem.placeholder}
          allowClear
          options={
            select
              ? select[segmentedItem].filter(
                  (el) => !el.visible || el.visible === 2,
                )
              : null
          }
          size={"middle"}
          enterButton="Search"
          onClear={(_) => onClearF(segmentedItem)}
        />
      )}
      {type === "range" && (
        <DateDOM
          dates={filters[segmentedItem]}
          onChange={update_filters}
          placeholder={segmentedItem.placeholder}
          type={segmentedItem}
          style={{
            width: "400px",
            textAlign: "center",
            marginRight: "10px",
          }}
        />
      )}
      {type === "autocomplete" && (
        <ConfigProvider>
          <Select
            showSearch
            defaultActiveFirstOption={false}
            filterOption={false}
            onSearch={handleSearch}
            placeholder={segmentedItem.placeholder}
            onChange={(e) => update_filters(segmentedItem, e)}
            allowClear
            notFoundContent={null}
            value={filters[segmentedItem] === 0 ? null : filters[segmentedItem]}
            style={{
              width: "400px",
              marginRight: "10px",
              textAlign: "left",
              color: "#000000e0 !important",
            }}
            loading={loading}
            size={"middle"}
            disabled={false}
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
      )}
    </div>
  );
};

export default InForm;
