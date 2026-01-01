const Loading = () => {
  return (
    <div className="space-y-6 p-6">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="bg-white rounded-lg p-4 shadow-sm animate-pulse"
        >
          <div className="flex items-start gap-4">
            <div className="w-5 h-5 bg-gray-200 rounded" />
            <div className="flex-1 space-y-3">
              <div className="h-5 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-100 rounded w-full" />
              <div className="flex gap-2">
                <div className="h-6 bg-gray-100 rounded-full w-20" />
                <div className="h-6 bg-gray-100 rounded-full w-24" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loading;