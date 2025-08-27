import { useState } from "react";
import style from "../styles/main.module.css";
import TextArea from "antd/es/input/TextArea";
import { Button } from "antd";

const MessageWindow = ({ sendMessage, bid_id, type, load }) => {
  const [text, setText] = useState("");
  const s_message = (t, b, type) => {
    setText("");
    console.log(type);
    sendMessage(t, b, type);
  };

  return (
    <div className={style.mainform__message__window}>
      <TextArea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ textTransform: "none" }}
      />
      <div style={{ textAlign: "center", margin: "10px auto" }}>
        <Button
          loading={load}
          type={"primary"}
          onClick={(_) => s_message(text, bid_id, type)}
        >
          Отправить
        </Button>
      </div>
    </div>
  );
};

export default MessageWindow;
