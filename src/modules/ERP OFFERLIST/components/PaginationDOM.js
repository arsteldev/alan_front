import { Pagination } from "antd";
import { useEffect, useState } from "react";

const PaginationDOM = ({ page, setPage, total, limit, r }) => {
  return (
    <div ref={r}>
      <Pagination
        size="small"
        current={page}
        onChange={setPage}
        total={total}
        simple={true}
        pageSize={limit}
        showSizeChanger={false}
      />
    </div>
  );
};
export default PaginationDOM;
