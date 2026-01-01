import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";
import ApperIcon from "@/components/ApperIcon";

const MobileSidebar = ({ isOpen, onClose, categories, taskCounts }) => {
  const navItems = [
    { path: "/", label: "All Tasks", icon: "LayoutGrid", count: taskCounts.all },
    { path: "/today", label: "Today", icon: "Calendar", count: taskCounts.today },
    { path: "/upcoming", label: "Upcoming", icon: "Clock", count: taskCounts.upcoming },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-2xl z-50 lg:hidden overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <ApperIcon name="CheckSquare" className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">TaskFlow</h1>
                    <p className="text-xs text-gray-500">Stay organized</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ApperIcon name="X" size={20} />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-primary text-white shadow-sm"
                          : "text-gray-700 hover:bg-gray-100"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <ApperIcon name={item.icon} size={18} />
                          <span>{item.label}</span>
                        </div>
                        {item.count > 0 && (
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-xs font-semibold",
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-gray-200 text-gray-700"
                            )}
                          >
                            {item.count}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-8">
                <h3 className="px-4 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Categories
                </h3>
                <nav className="space-y-1">
                  {categories.map((category) => (
                    <NavLink
                      key={category.Id}
                      to={`/category/${category.name.toLowerCase()}`}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-gray-100 border-l-4"
                            : "text-gray-700 hover:bg-gray-50 border-l-4 border-transparent"
                        )
                      }
                      style={({ isActive }) => ({
                        borderLeftColor: isActive ? category.color : "transparent",
                      })}
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-3">
                            <ApperIcon
                              name={category.icon}
                              size={18}
                              style={{ color: isActive ? category.color : undefined }}
                            />
                            <span>{category.name}</span>
                          </div>
                          {taskCounts[category.name.toLowerCase()] > 0 && (
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-semibold"
                              style={{
                                backgroundColor: `${category.color}20`,
                                color: category.color,
                              }}
                            >
                              {taskCounts[category.name.toLowerCase()]}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  ))}
                </nav>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;