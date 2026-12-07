
import BudgetPanel from "../features/budget/BudgetPanel";

export default function Budget() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <BudgetPanel />
      </div>
    </main>
  );
}
