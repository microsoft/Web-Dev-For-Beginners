// index.js
import en from "./en.json";
import ko from "./ko.json";
import id from "./id.json";
import hi from "./hi.json";
import it from "./it.json";
import ja from "./ja.json";
import el from "./el.json";
import ms from "./ms.json";
import es from "./es.json";
import nl from "./nl.json";
import zh_cn from "./zh_cn.json";
import zh_tw from "./zh_tw.json";
import fr from "./fr.json";
import ta from "./ta.json";
import ptBr from "./pt-BR.json";
//export const defaultLocale = 'en';

const messages = {
  en: en[0],
  ko: ko[0],
  id: id[0],
  hi: hi[0],
  it: it[0],
  ja: ja[0],
  el: el[0],
  ms: ms[0],
  es: es[0],
  nl: nl[0],
  zh_cn: zh_cn[0],
  zh_tw: zh_tw[0],
  fr: fr[0],
  ta: ta[0],
  ["pt-BR"]: ptBr[0],
};

const normalize = (tag) => tag.toLowerCase().replace("-", "_");

// Pick the quiz file for a browser locale such as "fr-FR" or "zh-CN".
// Falls back to English when the language has no translation yet.
export function getFileByLocale(locale) {
  const wanted = normalize(locale || "en");
  const keys = Object.keys(messages);
  const key =
    keys.find((k) => normalize(k) === wanted) ||
    keys.find((k) => normalize(k).split("_")[0] === wanted.split("_")[0]) ||
    "en";
  return messages[key];
}

export default messages;
