const get_companyName_by_id = (id, companies) => {
  try {
    return companies.find((el) => el.id === id)?.name;
  } catch (e) {
    console.log(e);
    return "";
  }
};
export default get_companyName_by_id;
