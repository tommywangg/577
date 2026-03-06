import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { EventMap } from '../components/EventMap';
import { EventCard } from '../components/EventCard';
import { X } from 'lucide-react';
import { Navbar } from '../components/Navbar';

export function MapPage() {
  const navigate = useNavigate();
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);
  const { events, loading, error, fetchEvents } = useEvents();

  useEffect(() => {
    // Map page should always start from the full event set, not previous page filters.
    void fetchEvents();
  }, [fetchEvents]);

  const selectedEvent = selectedEventId
    ? events.find((e) => e.id === selectedEventId)
    : null;

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#F7F5F0' }}>
      {/* Top Navigation */}
      <Navbar />

      {/* Map Container */}
      <div className="flex-1 relative">
        {error ? (
          <div className="h-full flex items-center justify-center" style={{ color: '#8A2B2B' }}>
            {error}
          </div>
        ) : loading ? (
          <div className="h-full flex items-center justify-center" style={{ color: '#6B6B6B' }}>
            Loading map...
          </div>
        ) : (
          <EventMap
            events={events}
            onMarkerClick={(id) => setSelectedEventId(id)}
            onMarkerHover={setHoveredEventId}
            hoveredEventId={hoveredEventId}
            center={[34.0522, -118.2437]}
            zoom={12}
          />
        )}

        {/* Event Detail Sidebar */}
        {selectedEvent && (
          <div
            className="absolute top-4 right-4 w-96 rounded-xl overflow-hidden"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0 12px 48px rgba(46, 26, 26, 0.15)',
              maxHeight: 'calc(100% - 32px)',
              overflowY: 'auto',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedEventId(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full transition-all"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#2E1A1A',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(46, 26, 26, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#C2B280';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.color = '#2E1A1A';
              }}
            >
              <X size={20} />
            </button>

            {/* Event Card */}
            <div className="p-6">
              <EventCard
                event={selectedEvent}
                onClick={() => navigate(`/event/${selectedEvent.id}`)}
              />

              {/* View Details Button */}
              <button
                onClick={() => navigate(`/event/${selectedEvent.id}`)}
                className="w-full mt-4 px-6 py-3 rounded-full transition-all"
                style={{
                  backgroundColor: '#2E1A1A',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 500,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(46, 26, 26, 0.2)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(46, 26, 26, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(46, 26, 26, 0.2)';
                }}
              >
                View Full Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
