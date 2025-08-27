import { PROD_AXIOS_INSTANCE } from "../API/API";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PRODMODE } from "../CONFIG/config";

const initialState = {
  userData: {
    companies: [
      {
        id: 1,
        name: "FreeCompany",
        description: "Свободная компания",
        is_active: 1,
        template_prefix: "free",
        folder: "free",
        color: "#ff7700",
        ext_address_offers: null,
        path_logo: "",
        created_at: null,
        updated_at: null,
        places: [
          {
            id: 89,
            name: "bidmanager",
            label: "Роль менеджер",
            accessgroup: 4,
            accessname: "Менеджер",
            position: 210,
            place: 1,
          },
          {
            id: 91,
            name: "bidadministrator",
            label: "Роль администратора",
            accessgroup: 4,
            accessname: "Администратор",
            position: 220,
            place: 2,
          },
          {
            id: 90,
            name: "bidbuch",
            label: "Роль бухгалтера",
            accessgroup: 4,
            accessname: "Бухгалтер",
            position: 230,
            place: 3,
          },
        ],
      },
      {
        id: 2,
        name: "Arstel",
        description: "OOO Арстел",
        is_active: 1,
        template_prefix: "ars",
        folder: "arstel",
        color: "#ff7700",
        ext_address_offers: null,
        path_logo: "/images/identics/adw32jk2jl/Arstel_logo.svg",
        created_at: null,
        updated_at: null,
        places: [
          {
            id: 89,
            name: "bidmanager",
            label: "Роль менеджер",
            accessgroup: 4,
            accessname: "Менеджер",
            position: 210,
            place: 1,
          },
          {
            id: 91,
            name: "bidadministrator",
            label: "Роль администратора",
            accessgroup: 4,
            accessname: "Администратор",
            position: 220,
            place: 2,
          },
          {
            id: 90,
            name: "bidbuch",
            label: "Роль бухгалтера",
            accessgroup: 4,
            accessname: "Бухгалтер",
            position: 230,
            place: 3,
          },
        ],
      },
      {
        id: 3,
        name: "Rondo",
        description: "ООО Рондо",
        is_active: 1,
        template_prefix: "rond",
        folder: "rondo",
        color: "#229922",
        ext_address_offers: null,
        path_logo: "/images/identics/iwtRd02l2h/logo_LDA.svg",
        created_at: null,
        updated_at: null,
        places: [
          {
            id: 89,
            name: "bidmanager",
            label: "Роль менеджер",
            accessgroup: 4,
            accessname: "Менеджер",
            position: 210,
            place: 1,
          },
          {
            id: 91,
            name: "bidadministrator",
            label: "Роль администратора",
            accessgroup: 4,
            accessname: "Администратор",
            position: 220,
            place: 2,
          },
          {
            id: 90,
            name: "bidbuch",
            label: "Роль бухгалтера",
            accessgroup: 4,
            accessname: "Бухгалтер",
            position: 230,
            place: 3,
          },
        ],
      },
    ],
    user: {
      id: 46,
      surname: "Кошелев",
      name: "Александр",
      secondname: "Станиславович",
      occupy: "коммерческий директор",
      id_departament: 1,
      id_role: 2,
      email: "",
      phone: "100",
      id_company: 2,
      sales_role: 1,
      active_company: 2,
      telegram_id: null,
      skud_filial_id: 2,
      super: 1,
      active_company_name: "Arstel",
    },
    duration: 0.002816915512084961,
    message: "OK",
    status: 200,
    notifications: [],
    acls: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
      22, 23, 24, 27, 28, 33, 34, 36, 37, 39, 41, 42, 43, 44, 45, 46, 47, 48,
      49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66,
      67, 68, 69, 70, 71, 72, 73, 74, 75, 77, 78, 79, 80, 81, 82, 83, 84, 85,
      86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 98, 99, 100, 101, 102, 103,
      104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118,
      119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133,
      134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148,
      149,
    ],
    mode: "",
    state: [],
  },
  status: null,
};

const _token = document.querySelector('meta[name="csrf-token"]')?.content;

export const getUserDataThunk = createAsyncThunk(
  "main/getUserData",
  async () => {
    if (PRODMODE) {
      const user_data_response = await PROD_AXIOS_INSTANCE.get(
        "/sales/data/getuserstate",
      );
      return await user_data_response.data.data;
    }
  },
);
export const setUserRoleThunk = createAsyncThunk(
  "main/setUserRole",
  async (id) => {
    const format_data = { _token, place: id };
    const select_role_response = await PROD_AXIOS_INSTANCE.post(
      `/auth/me`,
      format_data,
    );
    return await select_role_response.data;
  },
);

const mainSlice = createSlice({
  name: "main/userData",
  initialState,
  reducers: {
    setUserData(state, action) {
      state.userData = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getUserDataThunk.pending, (state) => {
        state.status = "in progress";
      })
      .addCase(getUserDataThunk.fulfilled, (state, action) => {
        state.status = "success";
        console.log(action.payload);
        state.userData = action.payload;
        //state.companies = state.companies.concat(action.payload)
      })
      .addCase(getUserDataThunk.rejected, (state, action) => {
        state.status = "fail";
        console.log(action.payload);
        console.log(action.error.message);
        //state.error = action.error.message
      })
      .addCase(setUserRoleThunk.pending, (state) => {
        state.status = "in progress";
      })
      .addCase(setUserRoleThunk.fulfilled, (state, action) => {
        state.status = "success";
        getUserDataThunk();
        //state.companies = state.companies.concat(action.payload)
      })
      .addCase(setUserRoleThunk.rejected, (state, action) => {
        state.status = "fail";
        console.log(action.payload);
        console.log(action.error.message);

        //state.error = action.error.message
      });
  },
});

export const { setUserData } = mainSlice.actions;

export default mainSlice;
