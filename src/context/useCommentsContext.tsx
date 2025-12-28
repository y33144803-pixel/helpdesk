import { useContext } from "react";
import { CommentsContext } from "./commentsContext.tsx";
import type { CommentsContextType } from "./commentsContext.tsx";


const useCommentsContext = (): CommentsContextType => {
  const context = useContext(CommentsContext);
    if (!context) {
    throw new Error("useCommentsContext must be used within a CommentsProvider");
  }
    return context;
};

export default useCommentsContext;