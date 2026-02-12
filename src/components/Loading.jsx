const Loading = ({ type = "post" }) => {
  if (type === "post") {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
        <div className="h-4 w-24 bg-gray-200 rounded mb-4"></div>

        <div className="h-6 w-3/4 bg-gray-200 rounded mb-4"></div>

        <div className="h-64 w-full bg-gray-200 rounded-xl mb-4"></div>

        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
        </div>

        <div className="flex gap-6 mt-6">
          <div className="h-5 w-12 bg-gray-200 rounded"></div>
          <div className="h-5 w-5 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (type === "text") {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
        <div className="h-4 w-full bg-gray-200 rounded"></div>
        <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return null;
};

export default Loading;
