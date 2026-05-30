import { useState } from 'react';
import { motion } from 'framer-motion';
import { diningShowcase, diningTimeSlots } from '../assets/data';
import SectionReveal from '../components/SectionReveal';
import BookingModal from '../components/BookingModal';
import '../styles/dining-page.css';

export default function Dining() {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(diningTimeSlots[1]);
  const [guests, setGuests] = useState(2);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (date) setModalOpen(true);
  };

  const handleConfirm = () => {
    setModalOpen(false);
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 4000);
  };

  return (
    <main className="page page--dining">
      <div className="dining-page__hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Culinary Journey</span>
            <h1 className="dining-page__title">Village Dining</h1>
            <p className="dining-page__intro">
              Reserve traditional meals, regional thalis, and lantern-lit outdoor dining at
              partner farms across India.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="dining-page__showcase">
            {diningShowcase.map((item, index) => (
              <motion.article
                key={item.id}
                className="dining-page__showcase-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="dining-page__showcase-info glass-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dining-page__reserve bg-warm-gradient">
        <div className="container">
          <div className="dining-page__reserve-layout">
            <SectionReveal>
              <header className="section-header section-header--left">
                <span className="section-label">Reservations</span>
                <h2 className="section-title">Book Your Table</h2>
                <p className="section-subtitle">
                  Select date, time, and guests for an unforgettable farm-to-table experience.
                </p>
              </header>
            </SectionReveal>

            <motion.form
              className="dining-page__form glass-card"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="dining-page__field">
                <label htmlFor="dining-date">Reservation Date</label>
                <input
                  id="dining-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="dining-page__field">
                <label>Time Slot</label>
                <div className="dining-page__slots">
                  {diningTimeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`dining-page__slot ${timeSlot === slot ? 'dining-page__slot--active' : ''}`}
                      onClick={() => setTimeSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="dining-page__field">
                <label htmlFor="dining-guests">Guests</label>
                <input
                  id="dining-guests"
                  type="number"
                  min="1"
                  max="20"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value, 10) || 1)}
                />
              </div>

              <button type="submit" className="btn btn-primary dining-page__submit">
                Book Table
              </button>

              {confirmed && (
                <motion.p
                  className="dining-page__confirmed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Table reserved! Confirmation sent to your email.
                </motion.p>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Dining Reservation"
        subtitle="VillageRoots Farm Dining"
        checkIn={date}
        guests={guests}
        pricePerNight={500}
        timeSlot={timeSlot}
        type="dining"
        onConfirm={handleConfirm}
      />
    </main>
  );
}
