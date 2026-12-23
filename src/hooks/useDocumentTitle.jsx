import { useEffect } from "react";

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} | Blue Lock Camp`;
  }, [title]);
}

export default useDocumentTitle;
