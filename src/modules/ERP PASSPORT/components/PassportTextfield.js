import { ConfigProvider, Input } from "antd";
import style from "../styles/general.module.css";
import TextArea from "antd/es/input/TextArea";
import { useEffect, useRef } from "react";
const theme = {
  components: {
    Input: {
      colorTextDisabled: "#3d3d3d",
      colorErrorText: "#1676fd",
    },
    TextArea: {
      colorTextDisabled: "#3d3d3d",
      colorErrorText: "#1676fd",
      colorBgContainerDisabled: "#fff",
    },
  },
};
const PassportInput = ({
  disabled,
  onchange,
  value,
  field_name,
  status = false,
  parentName,
  childName,
  variant = "filled",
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
    onchange(field_name, e.target.value, parentName, childName);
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
    onchange(field_name, "", parentName, childName);
  };

  return (
    <ConfigProvider theme={theme}>
      <TextArea
        ref={setRef}
        autoSize={{ minRows: 1, maxRows: 6 }}
        style={{
          fontWeight: "600 !important",
          backgroundColor: "#fff",
        }}
        className={style.inpt__passport}
        value={value}
        disabled={disabled}
        size={"small"}
        variant={variant}
        status={status ? "error" : ""}
        onChange={handleChange}
        onClear={handleClear}
      />
    </ConfigProvider>
  );
};
export default PassportInput;
