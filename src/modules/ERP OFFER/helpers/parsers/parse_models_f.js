const parse_models_f = (mod) => {
  return mod.map((el) => {
    return {
      key: el.id,
      label: el.name,
      value: el.id,
      price: el.prices,
      count_spb: el.count_spb,
      delivery_date: el.delivery_date,
    };
  });
};

export default parse_models_f;
