import dynamic from "next/dynamic";
import { Suspense } from "react";

const QuillEditorDefault = dynamic(() => import("./QuillEditorDefault"), { ssr: false });

function QuillEditor(props) {
  return (
    <Suspense fallback={null}>
      <QuillEditorDefault {...props} />
    </Suspense>
  );
}

export default QuillEditor;
