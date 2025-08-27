import style from "../styles/main.module.css";
import { Tabs } from "antd";

import { useEffect, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import MessageWindow from "./MessageWindow";
import { DS_COMMENTS } from "../../../CONFIG/DEFOLTSTATE";
import { PRODMODE } from "../../../CONFIG/config";
import Comment from "./Comment";

const Comments = ({ bid_id, newMess, _token, USERROLE }) => {
  const [comments, setComments] = useState(DS_COMMENTS);
  const [load, setLoad] = useState(PRODMODE);
  const [tabs, setTabs] = useState([]);

  const get_comments = async () => {
    try {
      setLoad(true);
      const format_data = {
        _token,
        data: {
          bid_id,
        },
      };
      let comments_response = await PROD_AXIOS_INSTANCE.post(
        `/sales/data/getcomments`,
        format_data,
      );
      comments_response &&
        setComments(comments_response.data.data.comments.reverse());
    } catch (e) {
      console.log(e);
    } finally {
      setLoad(false);
    }
  };
  const sendMessage = async (text, bid_id, subrole) => {
    try {
      setLoad(true);
      const format_data = {
        _token: document.querySelector('meta[name="csrf-token"]')?.content,
        data: {
          bid_id: bid_id,
          text,
          subrole_id: subrole,
        },
      };
      let comments_response = await PROD_AXIOS_INSTANCE.post(
        "api/sales/makecomment",
        format_data,
      );
      comments_response && get_comments();
    } catch (e) {
      console.log(e);
    } finally {
      setLoad(false);
    }
  };

  const tabs_for_manager = [
    {
      key: "1",
      label: "Менеджер",
      children: (
        <MessageWindow
          sendMessage={sendMessage}
          bid_id={bid_id}
          type={0}
          load={load}
        />
      ),
    },
    {
      key: "2",
      label: "Инженер",
      children: (
        <MessageWindow
          sendMessage={sendMessage}
          bid_id={bid_id}
          type={1}
          load={load}
        />
      ),
    },
  ];
  const tabs_for_administrator = [
    {
      key: "1",
      label: "Администратор",
      children: (
        <MessageWindow
          sendMessage={sendMessage}
          bid_id={bid_id}
          type={2}
          load={load}
        />
      ),
    },
  ];
  const tabs_for_buh = [
    {
      key: "1",
      label: "Бухгалтер",
      children: (
        <MessageWindow
          sendMessage={sendMessage}
          bid_id={bid_id}
          type={3}
          load={load}
        />
      ),
    },
  ];

  // EFFECTS
  useEffect(() => {
    if (USERROLE === 1) setTabs(tabs_for_manager);
    if (USERROLE === 2) setTabs(tabs_for_administrator);
    if (USERROLE === 3) setTabs(tabs_for_buh);
  }, [USERROLE, load]);
  useEffect(() => {
    PRODMODE && get_comments();
  }, [bid_id, newMess]);

  // RENDER
  return (
    <div className={style.mainform__comments__container}>
      <div className={style.textarea__container}>
        {comments.map((el) => (
          <Comment data={el} />
        ))}
      </div>
      <div className={style.textarea__container__one}>
        <Tabs defaultActiveKey="1" items={tabs} />
      </div>
    </div>
  );
};

export default Comments;
