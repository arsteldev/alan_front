import React, { useCallback, useEffect, useState } from "react";
import {
  DS_COMPANY_PASSPORT_TAB13_FIELDS,
  DS_COMPANY_PASSPORT_TAB1_FIELDS,
} from "../../../../CONFIG/DEFOLTSTATE";
import {
  PRODMODE,
  theme_for_passport_props_table,
} from "../../../../CONFIG/config";
import { ConfigProvider, Divider, Table } from "antd";
import style from "../../styles/general.module.css";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import PassportAutocomplete from "../PassportAutocomplete";
import moment from "moment/moment";
import ParentComp from "../parent/ParentComp";
import SplOrgComponent from "../contacts/custom/SplOrgComponent";
import PassportTextArea from "../PassportTextArea";
import ContactsListUI from "../contacts/ContactsListUI";
import { PROD_AXIOS_INSTANCE } from "../../../../API/API";
import NewParentComp from "../parent/NewParentComp";
import GeneralData_1 from "./GeneralData_1";
import GeneralData_2 from "./GeneralData_2";

const GeneralData = ({
  _token,
  editMode,
  load,
  company_id,
  post_data,
  post_contacts,
  openNotification,
  setFields,
  fields,
  setContactsFacesFields,
  contactsFacesFields,
  get_contacts_faces_fields,
}) => {
  return (
    <div className={style.firstfields__cont}>
      <div style={{ width: "100%" }}>
        <GeneralData_1
          _token={_token}
          editMode={editMode}
          post_data={post_data}
          load={load}
          company_id={company_id}
          setGeneralFields={setFields}
          openNotification={openNotification}
          generalFields={fields}
        />
      </div>
      <div className={style.divider}></div>
      <div style={{ width: "100%" }}>
        <GeneralData_2
          _token={_token}
          editMode={editMode}
          load={load}
          post_data={post_contacts}
          company_id={company_id}
          openNotification={openNotification}
          setContactsFacesFields={setContactsFacesFields}
          contactsFacesFields={contactsFacesFields}
          get_contacts_faces_fields={get_contacts_faces_fields}
        />
      </div>
    </div>
  );
};

export default GeneralData;
