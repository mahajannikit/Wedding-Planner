import { Box } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactQuill from "react-quill";
import { deleteImage, uploadImage } from "@src/services/api/uploads.service";
import ErrorService from "@src/services/errorService";
import { revertImagePath, transformImagePath } from "@src/utils/commonFn";

import "react-quill/dist/quill.snow.css"; // import styles
import { styles } from "./quillEditor.styles";

// Default modules and formats for fallback
const defaultFormats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "list",
  "bullet",
  "indent",
  "link",
  "image",
  "video",
];

// QuillEditorDefault
function QuillEditorDefault({
  theme = "snow",
  handleChange,
  editorHtml,
  formats = defaultFormats,
  containerClassName = ".quill-editor",
  showImagesAndVideosOpt = true,
  placeholder = "",
  disabled = false,
  uploadedImages = [],
  newlyUploadedImages = [],
  forEditBlog = false,
  handleImageUpload = () => {},
  setImageUploadingLoading,
}) {
  const quillRef = useRef(null);
  const uploadedImage = useRef(uploadedImages);
  const newlyUploadedImage = useRef(newlyUploadedImages);
  const editorContentRef = useRef(null);

  const [previousContent, setPreviousContent] = useState("");

  // Function to detect removed images
  const detectRemovedImages = useCallback(
    (previousCont, currentContent) => {
      const extractImageSrc = (html) => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        return Array.from(doc.querySelectorAll("img")).map((img) => img.src);
      };

      const prevImages = extractImageSrc(previousCont);
      const currImages = extractImageSrc(currentContent);

      const removedImages = prevImages.filter((src) => !currImages.includes(src));

      removedImages.forEach(async (imageUrl) => {
        const imgUrl = revertImagePath(imageUrl);

        if (uploadedImage?.current?.includes(imgUrl)) {
          // delete image from uploaded image
          const currentlyUploadedImage = [...uploadedImage.current];
          uploadedImage.current = currentlyUploadedImage.filter((img) => img !== imgUrl);
          handleImageUpload(uploadedImage.current, true);
        } else if (newlyUploadedImage?.current?.includes(imgUrl)) {
          // delete image from newly uploaded image
          const newImg = [...newlyUploadedImage.current];
          newlyUploadedImage.current = newImg.filter((img) => img !== imgUrl);
          handleImageUpload(newlyUploadedImage.current, false, true);
        }

        if (imageUrl) {
          await deleteImage({
            deleteFilePaths: [imgUrl],
          });
        }
      });
    },
    [handleImageUpload]
  );

  useEffect(() => {
    const quill = quillRef.current.getEditor();
    if (showImagesAndVideosOpt) {
      quill.on("text-change", (delta, oldDelta, source) => {
        if (source === "user") {
          const currentContent = quill.root.innerHTML;
          detectRemovedImages(previousContent, currentContent);
          setPreviousContent(currentContent);
          handleChange(currentContent);
        }
      });

      // Initialize the previous content
      setPreviousContent(quill.root.innerHTML);
    }

    return () => {
      quill.off("text-change");
    };
  }, [detectRemovedImages, handleChange, previousContent, showImagesAndVideosOpt]);

  useEffect(() => {
    if (quillRef.current) {
      const quill = quillRef.current.getEditor();
      const editor = quillRef.current.getEditor().root;
      editorContentRef.current = editor;
      quill.on("text-change", () => {
        const editorContainer = editorContentRef.current;
        if (editorContainer) {
          const shouldScroll =
            editorContainer.scrollHeight -
              editorContainer.scrollTop -
              editorContainer.clientHeight <=
            50;
          if (shouldScroll) {
            editorContainer.scrollTo({
              top: editorContainer.scrollHeight,
              behavior: "smooth",
            });
          }
        }
      });
    }
  }, []);

  const imageHandler = useCallback(() => {
    if (quillRef.current) {
      const input = document.createElement("input");
      input.setAttribute("type", "file");
      input.setAttribute("accept", "image/*");
      input.setAttribute("multiple", "true");
      input.click();
      input.onchange = async (e) => {
        const files = e.target.files ? Array.from(e.target.files) : [];

        let remainingImageLimit = 5;

        if (forEditBlog) {
          const allImageIncOldAndNew = [...uploadedImage.current, ...newlyUploadedImage.current];
          remainingImageLimit = Math.abs((allImageIncOldAndNew.length || 0) - 5);
        } else {
          remainingImageLimit = Math.abs((uploadedImage.current.length || 0) - 5);
        }

        if (files.length > remainingImageLimit) {
          ErrorService.sendErrorMessage("Cannot upload more than 5 images with one blog");
        } else {
          setImageUploadingLoading(true);
          const formData = new FormData();
          files.forEach((file) => formData.append("image", file));
          const result = await uploadImage(formData);

          if (result) {
            if (forEditBlog) {
              newlyUploadedImage.current = [
                ...newlyUploadedImage.current,
                ...(result?.fileUrls || []),
              ];
            } else {
              uploadedImage.current = [...uploadedImage.current, ...(result?.fileUrls || [])];
            }

            handleImageUpload(result?.fileUrls);
            result?.fileUrls?.forEach((file) => {
              const editor = quillRef.current.getEditor();
              const range = editor.getSelection();
              if (range) {
                editor.insertEmbed(range.index, "image", transformImagePath(file));
              }
            });
          }
          setImageUploadingLoading(false);
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const editorModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ size: [] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          ["link", ...(showImagesAndVideosOpt ? ["image", "video"] : [])],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
      clipboard: {
        matchVisual: false,
      },
    }),
    [imageHandler, showImagesAndVideosOpt]
  );

  return (
    <Box css={styles.editor}>
      <ReactQuill
        ref={quillRef}
        theme={theme}
        onChange={handleChange}
        value={editorHtml}
        modules={editorModules}
        formats={formats}
        bounds={containerClassName}
        placeholder={placeholder}
        readOnly={disabled}
      />
    </Box>
  );
}

export default React.memo(QuillEditorDefault);
