import { ConfigProvider, Spin, Card } from "antd";
import React, { useRef, useState, useEffect } from "react";
import CardTitle from "./CardTitle";
import CardContent from "./CardContent";
import styles from "../orglist.module.css";

const MemoCardTitle = React.memo(CardTitle);
const MemoCardContent = React.memo(CardContent);

const DataCards = ({ create_bid, DATA, user, setCurrent }) => {
  const [visibleData, setVisibleData] = useState([]);
  const listContainerRef = useRef(null);
  const cachedPages = useRef(new Map());
  const PAGE_SIZE = 30;

  // Инициализация данных
  useEffect(() => {
    if (DATA.length > 0) {
      setVisibleData(DATA.slice(0, PAGE_SIZE));
      cachedPages.current.set(0, DATA.slice(0, PAGE_SIZE));
    }
  }, [DATA]);

  // Отслеживаем обновления DATA для синхронизации
  useEffect(() => {
    if (DATA.length > visibleData.length) {
      setVisibleData((prev) => [
        ...prev,
        ...DATA.slice(prev.length, prev.length + PAGE_SIZE),
      ]);
    }
  }, [DATA]);

  return (
    <div
      className={styles.org__card__box}
      ref={listContainerRef}
      style={{ position: "relative", height: "100%" }}
    >
      <ConfigProvider theme={{ components: { Card: { headerBg: "#f3f3f3" } } }}>
        {DATA.map((el) => {
          return (
            <Card
              title={<MemoCardTitle user={user} el={el} />}
              size="small"
              hoverable
              className={styles.org__card}
            >
              <MemoCardContent
                create_bid={create_bid}
                user={user}
                el={el}
                setCurrent={setCurrent}
              />
            </Card>
          );
        })}
      </ConfigProvider>
    </div>
  );
};

export default DataCards;
