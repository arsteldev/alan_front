import { Pagination } from "antd";

const PaginationDOM = ({ page, setPage, total, limit, r }) => {
  return (
    <div ref={r}>
      <Pagination
        simple
        size="small"
        current={page}
        onChange={setPage}
        total={total}
        pageSize={limit}
        showSizeChanger={false}
      />
    </div>
  );
};

export default PaginationDOM;
