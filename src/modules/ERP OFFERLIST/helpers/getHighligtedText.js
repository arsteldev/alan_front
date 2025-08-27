export const getHighlightedText = (text, highlight) => {
  // Split on highlight term and include term into parts, ignore case
  if (text && highlight) {
    let h = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = text.split(new RegExp(`(${h})`, "gi"));
    return (
      <span>
        {" "}
        {parts.map((part, i) => (
          <span
            key={i}
            style={
              part.toLowerCase() === h.toLowerCase()
                ? { fontWeight: "bold", background: "yellow" }
                : {}
            }
          >
            {part}
          </span>
        ))}{" "}
      </span>
    );
  } else return text;
};
