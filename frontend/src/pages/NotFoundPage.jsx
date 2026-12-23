import { Link } from "react-router-dom";
import { MessageSquare } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-4">
      <div className="text-center space-y-4 max-w-md">
        <div className="mx-auto size-14 rounded-2xl bg-primary/10 flex items-center justify-center">
          <MessageSquare className="size-7 text-primary" />
        </div>
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-base-content/60">
          That page is not part of Yabble. Head back to your conversations or sign in to continue.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Yabble
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
