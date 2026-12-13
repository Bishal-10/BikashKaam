import { JOB_CATEGORIES } from '../../data/categories';
import { useApp } from '../../context/AppContext';
import { CategoryCard } from './CategoryCard';

export function PopularCategoriesSection() {
  const { approvedJobs } = useApp();

  const countByCategory = (categoryName) =>
    approvedJobs.filter((job) => job.category === categoryName).length;

  return (
    <section className="py-14 sm:py-16 bg-[#F5F7FB]">
      <div className="bk-container">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#102B57]">
            Popular Categories
          </h2>
          <p className="text-[15px] text-[#64748B] mt-1.5">
            Explore opportunities by job category.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {JOB_CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              jobCount={countByCategory(category.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
