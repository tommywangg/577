import { useEffect, useState } from 'react';
import { Navbar } from "../components/Navbar";
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/eventsData';
import { useEvents } from '../context/EventsContext';
import { EventCard } from '../components/EventCard';
import { Search, SlidersHorizontal } from 'lucide-react';
import { extractEventDateKey } from '../lib/eventDate';

function normalizeDate(value: string) {
  return extractEventDateKey(value);
}

export function ExplorePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const { events, loading, error, fetchEvents } = useEvents();
  const normalizedSelectedDate = normalizeDate(selectedDate);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchEvents({
        search: searchQuery || undefined,
        category: selectedCategory === 'All' ? undefined : selectedCategory,
        // Date filter is applied client-side to avoid backend date-format mismatch.
      });
    }, 300);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchQuery, selectedCategory, fetchEvents]);

  const filteredEvents = normalizedSelectedDate
    ? events.filter((event) => normalizeDate(event.date) === normalizedSelectedDate)
    : events;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F5F0' }}>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        
        {/* Search Bar */}
        <div className="mb-8">
          <div
            className="flex items-center gap-4 px-6 py-4 rounded-full"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0 4px 12px rgba(46, 26, 26, 0.06)',
            }}
          >
            <Search size={20} color="#6B6B6B" />

            <input
              type="text"
              placeholder="Search events, locations, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none"
              style={{
                fontSize: '16px',
                color: '#2E1A1A',
                backgroundColor: 'transparent',
                border: 'none',
              }}
            />

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2 rounded-lg transition-all"
              style={{
                backgroundColor: showFilters ? '#C2B280' : '#F5F3EE',
                color: showFilters ? '#FFFFFF' : '#2E1A1A',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        <div className="flex gap-8">

          {/* Filter Panel */}
          {showFilters && (
            <aside
              className="w-64 rounded-xl p-6 flex-shrink-0"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 4px 12px rgba(46, 26, 26, 0.06)',
                height: 'fit-content',
              }}
            >
              <h3
                className="mb-4"
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#2E1A1A',
                }}
              >
                Filters
              </h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4
                  className="mb-3"
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#6B6B6B',
                  }}
                >
                  Category
                </h4>

                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="w-full text-left px-3 py-2 rounded-lg transition-all"
                      style={{
                        backgroundColor:
                          selectedCategory === category
                            ? 'rgba(194, 178, 128, 0.15)'
                            : 'transparent',
                        color:
                          selectedCategory === category
                            ? '#2E1A1A'
                            : '#6B6B6B',
                        fontSize: '14px',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight:
                          selectedCategory === category ? 500 : 400,
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Filter Placeholder */}
              <div className="mb-6">
                <h4
                  className="mb-3"
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#6B6B6B',
                  }}
                >
                  Date
                </h4>

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="YYYY-MM-DD"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg outline-none"
                  style={{
                    color: '#2E1A1A',
                    fontSize: '14px',
                    border: '1px solid #E5E2DA',
                    backgroundColor: '#F5F3EE',
                  }}
                />
              </div>
            </aside>
          )}

          {/* Events Grid */}
          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p style={{ fontSize: '16px', color: '#6B6B6B' }}>
                {loading ? 'Loading events...' : error ? error : filteredEvents.length + ' events found'}
              </p>
            </div>

            {filteredEvents.length === 0 ? (
              <div
                className="text-center py-24 rounded-xl"
                style={{
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 4px 12px rgba(46, 26, 26, 0.06)',
                }}
              >
                <p style={{ fontSize: '18px', color: '#6B6B6B' }}>
                  No events found matching your criteria
                </p>

                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedDate('');
                  }}
                  className="mt-4 px-6 py-2 rounded-full"
                  style={{
                    backgroundColor: '#2E1A1A',
                    color: '#FFFFFF',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => navigate(`/event/${event.id}`)}
                  />
                ))}
              </div>
            )}
          </main>

        </div>
      </div>

      {/* Footer Spacer */}
      <div style={{ height: '64px' }} />

    </div>
  );
}
