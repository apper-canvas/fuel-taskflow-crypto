import ApperIcon from "@/components/ApperIcon";

const Empty = ({ 
  title = "No tasks yet!", 
  message = "Add your first task above to get started",
  icon = "CheckSquare"
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full flex items-center justify-center">
          <ApperIcon name={icon} className="w-12 h-12 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">
            {title}
          </h3>
          <p className="text-gray-600 text-lg">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Empty;