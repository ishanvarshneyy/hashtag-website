import { motion } from 'framer-motion'
import type { Event } from '../../constants/data'

export default function EventProgram({ event }: { event: Event }): JSX.Element {
  return (
    <div className="event-program-grid">
      <div className="event-program-column">
        {!!event.tracks?.length && (
          <motion.section
            className="event-panel"
            id="event-tracks"
            tabIndex={-1}
            aria-labelledby="event-tracks-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id="event-tracks-title">Themes &amp; tracks</h2>
            <ul className="event-tracks">
              {event.tracks.map((track, idx) => (
                <motion.li
                  key={track}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.32, delay: idx * 0.04 }}
                  className="motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform"
                >
                  {track}
                </motion.li>
              ))}
            </ul>
          </motion.section>
        )}

        {!!event.winners?.length && (
          <motion.section
            className="event-panel"
            id="event-winners"
            tabIndex={-1}
            aria-labelledby="event-winners-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id="event-winners-title">Winners &amp; Hall of Fame</h2>
            <dl className="event-prizes">
              {event.winners.map((winner, idx) => (
                <motion.div
                  key={`${winner.position}-${winner.team}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                  className="motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform"
                >
                  <dt>{winner.position}</dt>
                  <dd className="event-prize-amount">{winner.team}</dd>
                  {winner.members && <dd>{winner.members}</dd>}
                </motion.div>
              ))}
            </dl>
          </motion.section>
        )}

        {!!event.prizes?.length && (
          <motion.section
            className="event-panel"
            id="event-prizes"
            tabIndex={-1}
            aria-labelledby="event-prizes-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id="event-prizes-title">Prizes &amp; rewards</h2>
            <dl className="event-prizes">
              {event.prizes.map((prize, idx) => (
                <motion.div
                  key={prize.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                  className="motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform"
                >
                  <dt>{prize.title}</dt>
                  <dd className="event-prize-amount">{prize.amount}</dd>
                  <dd>{prize.winners}</dd>
                </motion.div>
              ))}
            </dl>
          </motion.section>
        )}
      </div>

      <div className="event-program-column">
        {!!event.timeline?.length && (
          <motion.section
            className="event-panel"
            id="event-timeline"
            tabIndex={-1}
            aria-labelledby="event-timeline-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id="event-timeline-title">Timeline &amp; stages</h2>
            <ol className="event-timeline">
              {event.timeline.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.34, delay: idx * 0.05 }}
                >
                  <p className="event-timeline-date">{item.date} · {item.location}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.li>
              ))}
            </ol>
          </motion.section>
        )}

        {event.eligibility && (
          <motion.section
            className="event-panel"
            id="event-eligibility"
            tabIndex={-1}
            aria-labelledby="event-eligibility-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 id="event-eligibility-title">Eligibility</h2>
            <p>{event.eligibility}</p>
          </motion.section>
        )}
      </div>
    </div>
  )
}
