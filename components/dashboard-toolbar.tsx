"use client"

import { useState } from "react"
import { Search, Menu, X, ChevronDown } from "lucide-react"

interface DateRange {
  label: string
  value: string
}

export function DashboardToolbar() {
  const [dateRange, setDateRange] = useState<string>("6M")
  const [searchQuery, setSearchQuery] = useState<string>("") 
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false)

  const dateRanges: DateRange[] = [
    { label: "1 Month", value: "1M" },
    { label: "3 Months", value: "3M" },
    { label: "6 Months", value: "6M" },
    { label: "1 Year", value: "1Y" },
    { label: "Custom", value: "custom" },
  ]

  return (
    <>
      {/* Desktop Toolbar */}
      <div className="hidden md:block sticky top-16 z-40 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="px-6 py-3 flex items-center justify-between gap-3">
          {/* Left Section: Date range and filters */}
          <div className="flex items-center gap-3">
            {/* Date Range Picker */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-200 transition-colors">
                <span>Last {dateRange}</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {dateRanges.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => setDateRange(range.value)}
                    className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filters removed - non-functional */}
          </div>

          {/* Center Section: Search Bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search facilities, countries, metrics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Right Section: Actions */}
          <div className="flex items-center gap-2">
            {/* Export Dropdown - Functional implementation in OperationsTable */}
          </div>
        </div>
      </div>

      {/* Mobile Toolbar */}
      <div className="md:hidden sticky top-16 z-40 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="px-4 py-3 flex items-center justify-between">
          {/* Search Bar */}
          <div className="flex-1 mr-3">
            <div className="relative">
              <Search size={16} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Menu Toggle */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="px-4 py-3 border-t border-white/10 bg-slate-800/50 backdrop-blur-sm">
            {/* Date Range */}
            <div className="mb-3">
              <p className="text-xs font-semibold text-slate-400 mb-2">Date Range</p>
              <div className="flex gap-2 flex-wrap">
                {dateRanges.slice(0, 4).map((range) => (
                  <button
                    key={range.value}
                    onClick={() => setDateRange(range.value)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      dateRange === range.value
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    {range.value}
                  </button>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div className="mb-3">
              <p className="text-xs font-semibold text-slate-400 mb-2">Filters</p>
              <div className="flex flex-col gap-1.5">
                {facilityFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => {
                      setSelectedFilter(filter.value)
                      setShowMobileMenu(false)
                    }}
                    className={`px-3 py-1.5 rounded text-sm text-left transition-colors ${
                      selectedFilter === filter.value
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions removed - non-functional */}
          </div>
        )}
      </div>
    </>
  )
}
