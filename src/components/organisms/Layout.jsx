import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/organisms/Sidebar";
import MobileSidebar from "@/components/organisms/MobileSidebar";
import ApperIcon from "@/components/ApperIcon";
import taskService from "@/services/api/taskService";
import categoryService from "@/services/api/categoryService";

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [taskCounts, setTaskCounts] = useState({
    all: 0,
    today: 0,
    upcoming: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [cats, allTasks, todayTasks, upcomingTasks] = await Promise.all([
        categoryService.getAll(),
        taskService.getAll(),
        taskService.getToday(),
        taskService.getUpcoming(),
      ]);

      setCategories(cats);
      
      const counts = {
        all: allTasks.filter((t) => !t.completed).length,
        today: todayTasks.filter((t) => !t.completed).length,
        upcoming: upcomingTasks.filter((t) => !t.completed).length,
      };

      cats.forEach((cat) => {
        const catName = cat.name.toLowerCase();
        counts[catName] = allTasks.filter(
          (t) => t.category === catName && !t.completed
        ).length;
      });

      setTaskCounts(counts);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <div className="hidden lg:block">
        <Sidebar categories={categories} taskCounts={taskCounts} />
      </div>

      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        categories={categories}
        taskCounts={taskCounts}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 lg:hidden">
          <div className="px-4 py-3 flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ApperIcon name="Menu" size={24} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <ApperIcon name="CheckSquare" className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-lg font-bold text-gray-900">TaskFlow</h1>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet context={{ categories, refreshCounts: loadData }} />
        </main>
      </div>
    </div>
  );
};

export default Layout;