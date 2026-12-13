import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Briefcase, MapPin, ArrowRight } from 'lucide-react';
import { JOB_CATEGORIES } from '../../data/categories';
import { useApp } from '../../context/AppContext';

export function JobSearchBar() {
  const navigate = useNavigate();
  const { selectedCountry } = useApp();
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (category && category !== 'All Categories') params.set('category', category);
    if (city.trim()) params.set('city', city.trim());
    if (selectedCountry?.name) params.set('country', selectedCountry.name);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search jobs"
      className="w-full max-w-[930px] mx-auto bg-white border border-[#DCE3ED] rounded-[16px] p-3 shadow-search"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
        {/* 1. Keyword Input */}
        <div className="md:col-span-4 relative">
          <label htmlFor="hero-search-keyword" className="sr-only">
            Job title, keyword or company
          </label>
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="hero-search-keyword"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Job title, keyword or company"
            className="w-full h-[48px] pl-10 pr-3 rounded-[10px] border border-[#D9DEE7] bg-white text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#073D91] focus:outline-none"
          />
        </div>

        {/* 2. Category Dropdown */}
        <div className="md:col-span-3 relative">
          <label htmlFor="hero-search-category" className="sr-only">
            Job category
          </label>
          <Briefcase
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <select
            id="hero-search-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-[48px] pl-10 pr-3 rounded-[10px] border border-[#D9DEE7] bg-white text-sm text-[#1E293B] focus:border-[#073D91] focus:outline-none"
          >
            <option value="All Categories">All Categories</option>
            {JOB_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* 3. City Input */}
        <div className="md:col-span-3 relative">
          <label htmlFor="hero-search-city" className="sr-only">
            City
          </label>
          <MapPin
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="hero-search-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (e.g. Kathmandu)"
            className="w-full h-[48px] pl-10 pr-3 rounded-[10px] border border-[#D9DEE7] bg-white text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#073D91] focus:outline-none"
          />
        </div>

        {/* 4. Search Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full h-[48px] px-4 rounded-[10px] bg-[#E0113F] hover:bg-[#BD0D32] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Search Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
