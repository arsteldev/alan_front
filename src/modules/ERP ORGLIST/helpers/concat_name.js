export function concat_str() {
  let result = "";
  for (let i = 0, len = arguments.length; i < len; i++) {
    result += `${arguments[i]} `;
  }
  return result;
}
