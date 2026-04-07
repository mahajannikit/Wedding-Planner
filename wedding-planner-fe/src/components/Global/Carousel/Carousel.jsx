import dynamic from "next/dynamic";
import { Suspense } from "react";

const CarouselDefault = dynamic(() => import("./CarouselDefault"), { ssr: false });

function CarouselDynamic(props) {
  return (
    <Suspense fallback={null}>
      <CarouselDefault {...props} />
    </Suspense>
  );
}

export default CarouselDynamic;
