
import BudgetPanel from "../features/budget/BudgetPanel";

export default function Budget() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <BudgetPanel />
      </div>
    </main>
  );
}
