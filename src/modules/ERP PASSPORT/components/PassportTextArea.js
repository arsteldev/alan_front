import { ConfigProvider, Input } from "antd";
import style from "../styles/general.module.css";
import { useEffect, useRef } from "react";

const { TextArea } = Input;

const theme = {
  components: {
    Input: {
      colorTextDisabled: "#919191",
      colorBgContainerDisabled: "#fff",
      activeBg: "#fff",
    },
    TextArea: {
      colorTextDisabled: "#3d3d3d",
      colorErrorText: "#1676fd",
      colorBgContainerDisabled: "#fff",
    },
  },
};

const PassportTextArea = ({
  disabled,
  type,
  onChange,
  value,
  field_name,
  allowClear = true,
  parentName,
  childName,
}) => {
  const cursorRef = useRef(null);
  const textareaRef = useRef(null);

  const setRef = (node) => {
    if (node && node.resizableTextArea && node.resizableTextArea.textArea) {
      textareaRef.current = node.resizableTextArea.textArea;
    } else {
      textareaRef.current = null;
    }
  };

  const handleChange = (e) => {
    cursorRef.current = e.target.selectionStart;
    onChange(field_name, e.target.value, parentName, childName);
  };

  useEffect(() => {
    if (textareaRef.current && typeof cursorRef.current === "number") {
      console.log("textareaRef.current:", textareaRef.current);
      console.log(
        "setSelectionRange exists:",
        typeof textareaRef.current.setSelectionRange === "function",
      );

      setTimeout(() => {
        if (
          textareaRef.current &&
          typeof textareaRef.current.setSelectionRange === "function"
        ) {
          textareaRef.current.setSelectionRange(
            cursorRef.current,
            cursorRef.current,
          );
        } else {
          console.warn(
            "setSelectionRange is not a function on textareaRef.current",
          );
        }
      }, 0);
    }
  }, [value]);

  const handleClear = () => {
    onChange(field_name, "", parentName, childName);
  };

  return (
    <ConfigProvider theme={theme}>
      <TextArea
        ref={setRef}
        style={{ fontWeight: 600, margin: "2px auto", backgroundColor: "#fff" }}
        className={style.inpt__passport}
        value={value}
        autoSize={{ minRows: 2, maxRows: 20 }}
        disabled={disabled}
        size="small"
        allowClear={allowClear}
        onChange={handleChange}
        onClear={handleClear}
        variant={"filled"}
      />
    </ConfigProvider>
  );
};

export default PassportTextArea;
