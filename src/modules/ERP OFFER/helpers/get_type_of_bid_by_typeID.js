export const get_type_of_bid_by_typeID = (id, types) => {
  return types ? types.find((el) => el.value === id) : [];
};
