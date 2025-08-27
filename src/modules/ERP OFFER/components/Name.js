import { Select } from "antd";

const Name = ({ models, value, old, update_local_state, EDITMODE, index }) => {
  const format_models = models
    .map((el) => {
      const get_available = (count_spb, delivery_date, type_model) => {
        if (type_model === 2) {
          return 0;
        } else if (count_spb === 1) {
          return -2;
        } else return delivery_date;
      };
      return {
        value: el.id,
        key: el.id,
        currency: el.currency,
        label: el.name,
        type_model: el.type_model,
        presence: get_available(el.count_spb, el.delivery_date, el.type_model),
      };
    })
    .filter((e) => e.type_model === 0);
  return (
    <Select
      showSearch
      optionFilterProp="label"
      value={value}
      variant={"borderless"}
      disabled={EDITMODE}
      onSelect={(e, v) => update_local_state("model", v, index)}
      style={{ width: "100%", borderBottom: old ? "1px solid red" : "none" }}
      filterSort={(optionA, optionB) =>
        (optionA?.label ?? "")
          .toLowerCase()
          .localeCompare((optionB?.label ?? "").toLowerCase())
      }
      options={format_models}
    />
  );
};

export default Name;
