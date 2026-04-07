import { useCallback, useState } from "react";
import { ServicesList } from "../data/services-list";

function useServicesList() {
  const [serviceList, setServiceList] = useState(ServicesList);

  const handleServiceList = useCallback(
    (index, obj) => {
      const newServiceList = [...serviceList];
      newServiceList[index] = obj;
      setServiceList(newServiceList);
    },
    [serviceList]
  );
  return {
    serviceList,
    handleServiceList,
  };
}

export default useServicesList;
