import { chaptersHref } from "../utils/navigation";
import Icon from "./Icon";

export default function BackLink() {
  return (
    <a className="back-link" href={chaptersHref}>
      <Icon name="back" /> All chapters
    </a>
  );
}
