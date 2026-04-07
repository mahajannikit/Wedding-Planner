import { selectTags } from "@src/store/slices/siteGlobals";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export const useAllTags = () => {
  const tags = useSelector(selectTags);
  const allTags = useMemo(() => {
    const temp = [];
    tags.forEach((tag) => {
      temp.push(tag);
      if (tag.subTags.length > 0) {
        tag.subTags.forEach((subTag) => {
          temp.push({
            tagLabel: subTag.subTagLabel,
            _id: subTag._id,
          });
        });
      }
    });
    return temp;
  }, [tags]);

  return allTags;
};
