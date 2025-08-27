import { Input } from "antd";

import React from "react";

export const IdField = ({ update_filters, _token }) => {
  return (
    <div style={{ padding: "5px 0" }}>
      <Input
        style={{
          width: "280px",
          textAlign: "center",
          marginLeft: "20px",
        }}
        onChange={(e) => update_filters("bid_id", e.target.value)}
        value={filter["bid_id"]}
        placeholder={get_field_placeholder("bid_id")}
        size={"middle"}
        allowClear
        enterButton="Search"
        onClear={(_) => onClearF("bid_id")}
      />
    </div>
  );
};
