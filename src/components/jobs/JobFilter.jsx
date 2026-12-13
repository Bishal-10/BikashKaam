import { RotateCcw, Search } from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import {
  EDUCATION_LEVELS,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  JOB_CATEGORIES,
} from '../../data/categories';
import { Button } from '../common/Button';

export function JobFilter({ filters, onChange, onReset }) {
  const selectedCountryObj = COUNTRIES.find((c) => c.name === filters.country);
  const availableCities = selectedCountryObj ? selectedCountryObj.cities : [];

  return (
    <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card space-y-5">
      <div className="flex items-center justify-between border-b border-[#F0F4FB] pb-3">
        <h2 className="text-base font-bold text-[#102B57]">Filter Opportunities</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-[#E0113F] hover:text-[#BD0D32] inline-flex items-center gap-1 min-h-[32px]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset all
        </button>
      </div>

      {/* Keyword */}
      <div>
        <label htmlFor="filter-keyword" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Keyword
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="filter-keyword"
            type="text"
            value={filters.keyword}
            onChange={(e) => onChange('keyword', e.target.value)}
            placeholder="Title, skill, company..."
            className="w-full h-[42px] pl-9 pr-3 rounded-[10px] border border-[#D9DEE7] text-sm focus:border-[#073D91] focus:outline-none"
          />
        </div>
      </div>

      {/* Country */}
      <div>
        <label htmlFor="filter-country" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Country
        </label>
        <select
          id="filter-country"
          value={filters.country}
          onChange={(e) => {
            onChange('country', e.target.value);
            onChange('city', '');
          }}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="All">All Countries</option>
          {COUNTRIES.map((c) => (
            <option key={c.id} value={c.name}>
              {c.flag} {c.name} ({c.currency})
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div>
        <label htmlFor="filter-city" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          City
        </label>
        <input
          id="filter-city"
          list="city-suggestions"
          type="text"
          value={filters.city}
          onChange={(e) => onChange('city', e.target.value)}
          placeholder="e.g. Kathmandu, Pokhara"
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm focus:border-[#073D91] focus:outline-none"
        />
        <datalist id="city-suggestions">
          {availableCities.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </div>

      {/* Job Category */}
      <div>
        <label htmlFor="filter-category" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Job Category
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => onChange('category', e.target.value)}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="All Categories">All Categories</option>
          {JOB_CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Employment Type */}
      <div>
        <label htmlFor="filter-type" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Employment Type
        </label>
        <select
          id="filter-type"
          value={filters.employmentType}
          onChange={(e) => onChange('employmentType', e.target.value)}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="All">All Types</option>
          {EMPLOYMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Salary Range */}
      <div>
        <span className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Salary Range (Native Currency)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            aria-label="Minimum salary"
            value={filters.salaryMin}
            onChange={(e) => onChange('salaryMin', e.target.value)}
            placeholder="Min"
            className="w-full h-[40px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm focus:border-[#073D91] focus:outline-none"
          />
          <input
            type="number"
            min="0"
            aria-label="Maximum salary"
            value={filters.salaryMax}
            onChange={(e) => onChange('salaryMax', e.target.value)}
            placeholder="Max"
            className="w-full h-[40px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm focus:border-[#073D91] focus:outline-none"
          />
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <label htmlFor="filter-exp" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Experience Level
        </label>
        <select
          id="filter-exp"
          value={filters.experience}
          onChange={(e) => onChange('experience', e.target.value)}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="All">Any Experience</option>
          {EXPERIENCE_LEVELS.map((exp) => (
            <option key={exp} value={exp}>
              {exp}
            </option>
          ))}
        </select>
      </div>

      {/* Education Level */}
      <div>
        <label htmlFor="filter-edu" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Education Level
        </label>
        <select
          id="filter-edu"
          value={filters.education}
          onChange={(e) => onChange('education', e.target.value)}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="All">Any Education</option>
          {EDUCATION_LEVELS.map((edu) => (
            <option key={edu} value={edu}>
              {edu}
            </option>
          ))}
        </select>
      </div>

      {/* Date Posted */}
      <div>
        <label htmlFor="filter-date" className="block text-xs font-semibold text-[#102B57] mb-1.5">
          Date Posted
        </label>
        <select
          id="filter-date"
          value={filters.datePosted}
          onChange={(e) => onChange('datePosted', e.target.value)}
          className="w-full h-[42px] px-3 rounded-[10px] border border-[#D9DEE7] text-sm bg-white focus:border-[#073D91] focus:outline-none"
        >
          <option value="all">Any Time</option>
          <option value="1">Last 24 hours</option>
          <option value="3">Last 3 days</option>
          <option value="7">Last 7 days</option>
          <option value="14">Last 14 days</option>
        </select>
      </div>

      {/* Remote Checkbox */}
      <label className="flex items-center gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={filters.remoteOnly}
          onChange={(e) => onChange('remoteOnly', e.target.checked)}
          className="w-4 h-4 rounded border-[#D9DEE7] text-[#073D91] focus:ring-[#073D91]"
        />
        <span className="text-sm font-medium text-[#1E293B]">
          Remote opportunities only
        </span>
      </label>

      <Button variant="outline" size="sm" className="w-full" onClick={onReset}>
        Reset All Filters
      </Button>
    </div>
  );
}
