import { useState } from 'react';
import { Calendar, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { MainLayout } from '../../layouts/MainLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/modals/Modal';
import { DemoBanner } from '../../components/common/DemoBanner';
import { useApp } from '../../context/AppContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDisplayDate } from '../../utils/formatters';

export function EventsPage() {
  useDocumentTitle('Events & Career Fairs | BikashKaam');
  const { events, registeredEventIds, registerForEvent } = useApp();
  const [filterType, setFilterType] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const types = ['All', 'Career Fair', 'Recruitment Event', 'Training Workshop'];
  const visibleEvents =
    filterType === 'All' ? events : events.filter((e) => e.type === filterType);

  return (
    <MainLayout>
      <div className="bg-[#102B57] text-white py-10">
        <div className="bk-container">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Career Fairs, Recruitment Drives &amp; Workshops
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1">
            Upcoming community hiring events and skill-building workshops (Demo Schedule)
          </p>
        </div>
      </div>

      <div className="bk-container py-8 space-y-6">
        <DemoBanner message="Demo Events Directory: Registrations are simulated locally in your browser." />

        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`min-h-[40px] px-4 rounded-full text-sm font-semibold transition-colors ${
                filterType === t
                  ? 'bg-[#102B57] text-white'
                  : 'bg-white border border-[#DCE3ED] text-[#1E293B] hover:border-[#102B57]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleEvents.map((evt) => {
            const isRegistered = registeredEventIds.includes(evt.id);
            return (
              <article
                key={evt.id}
                className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 shadow-card flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EAF1FC] text-[#073D91]">
                      {evt.type}
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">{evt.mode}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#102B57] leading-snug">
                    {evt.title}
                  </h2>
                  <p className="text-xs font-nepali text-[#E0113F] font-medium mt-1">
                    {evt.nepaliTitle}
                  </p>
                  <p className="text-sm text-[#64748B] mt-2.5 leading-relaxed">
                    {evt.description}
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-[#1E293B]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#073D91]" />
                      <span>{formatDisplayDate(evt.date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#073D91]" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#E0113F]" />
                      <span>{evt.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F0F4FB] flex items-center justify-between gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedEvent(evt)}
                  >
                    Details
                  </Button>
                  {isRegistered ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166047]">
                      <CheckCircle2 className="w-4 h-4" /> Registered (Demo)
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant="crimson"
                      onClick={() => registerForEvent(evt.id)}
                    >
                      Register Free
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || ''}
        subtitle={selectedEvent?.nepaliTitle}
      >
        {selectedEvent && (
          <div className="space-y-4 text-sm">
            <p className="text-[#1E293B] leading-relaxed">{selectedEvent.description}</p>
            <div className="bg-[#F5F7FB] border border-[#DCE3ED] rounded-[12px] p-4 space-y-1.5">
              <div>
                <strong>Organizer:</strong> {selectedEvent.organizer}
              </div>
              <div>
                <strong>Date &amp; Time:</strong> {formatDisplayDate(selectedEvent.date)} ·{' '}
                {selectedEvent.time}
              </div>
              <div>
                <strong>Location:</strong> {selectedEvent.location}
              </div>
              <div>
                <strong>Demo Spots Remaining:</strong> {selectedEvent.spotsLeft}
              </div>
            </div>
            <div>
              <strong className="block text-[#102B57] mb-2">Event Highlights</strong>
              <ul className="space-y-1.5">
                {selectedEvent.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#166047] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
              <Button
                variant="crimson"
                disabled={registeredEventIds.includes(selectedEvent.id)}
                onClick={() => registerForEvent(selectedEvent.id)}
              >
                {registeredEventIds.includes(selectedEvent.id)
                  ? 'Registered (Demo)'
                  : 'Confirm Demo Registration'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
}
