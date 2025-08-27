export const get_role_in_active_company = (company_id, companies) => {
  try {
    return companies.find((el) => el.id === company_id)?.places;
  } catch (e) {
    console.log(e);
    return "";
  }
};
