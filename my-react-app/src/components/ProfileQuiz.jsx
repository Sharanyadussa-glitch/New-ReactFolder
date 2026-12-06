import { useEffect, useState } from 'react';
import './ProfileQuiz.css';

const API_URL = 'https://randomuser.me/api/?results=20&inc=name,email,location,picture';
const ROUND_COUNT = 5;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const pick = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[pick]] = [shuffled[pick], shuffled[index]];
  }
  return shuffled;
}

export default function ProfileQuiz() {
  const [request, setRequest] = useState(0);
  const [rounds, setRounds] = useState([]);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('study');
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
      setError(true);
    }, 10000);

    async function loadProfiles() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error('Profile request failed');

        const { results } = await response.json();
        if (controller.signal.aborted) return;

        const profiles = Array.isArray(results) ? results.filter((profile) =>
          profile?.name?.first && profile.name.last && profile.email &&
          profile.location?.city && profile.location.country && profile.picture?.large
        ) : [];
        const countries = [...new Set(profiles.map((profile) => profile.location.country))];
        if (profiles.length < ROUND_COUNT || countries.length < 4) {
          throw new Error('Too few profiles or countries');
        }

        setRounds(shuffle(profiles).slice(0, ROUND_COUNT).map((profile) => ({
          profile,
          options: shuffle([
            profile.location.country,
            ...shuffle(countries.filter((country) => country !== profile.location.country)).slice(0, 3),
          ]),
        })));
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        clearTimeout(timeout);
      }
    }

    loadProfiles();
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [request]);

  function restart() {
    setError(false);
    setRounds([]);
    setIndex(0);
    setPhase('study');
    setAnswer(null);
    setScore(0);
    setRequest((previous) => previous + 1);
  }

  function nextRound() {
    if (index + 1 === rounds.length) {
      setPhase('finished');
      return;
    }
    setIndex(index + 1);
    setAnswer(null);
    setPhase('study');
  }

  const round = rounds[index];
  const country = round?.profile.location.country;

  function chooseCountry(choice) {
    if (phase !== 'guess') return;
    setAnswer(choice);
    if (choice === country) setScore((previous) => previous + 1);
    setPhase('feedback');
  }

  return (
    <main className="profile-quiz">
      <header className="profile-quiz__intro">
        <h1>Passport Recall</h1>
        <p>Study a sample profile, then guess its country. Each correct answer earns one point.</p>
      </header>

      {error && (
        <section className="profile-quiz__panel">
          <p role="alert">Couldn’t load enough profiles. Try again to start the game.</p>
          <button type="button" onClick={restart}>Try again</button>
        </section>
      )}

      {!error && !round && (
        <p className="profile-quiz__panel" role="status">Loading profiles…</p>
      )}

      {round && phase === 'finished' && (
        <section className="profile-quiz__panel">
          <h2>Game complete</h2>
          <p role="status">Final score: {score} out of {rounds.length}</p>
          <button type="button" onClick={restart}>Play again</button>
        </section>
      )}

      {round && phase !== 'finished' && (
        <section className="profile-quiz__panel" aria-labelledby="profile-quiz-question">
          <div className="profile-quiz__progress" aria-live="polite">
            <span>Round {index + 1} of {rounds.length}</span>
            <span>Score {score}</span>
          </div>
          <div className="profile-quiz__person">
            <img src={round.profile.picture.large} alt="" width="80" height="80" />
            <div>
              <h2>{round.profile.name.first} {round.profile.name.last}</h2>
              <p>{round.profile.email}</p>
            </div>
          </div>

          {phase === 'study' ? (
            <div className="profile-quiz__question">
              <h3 id="profile-quiz-question">Study the location</h3>
              <p>{round.profile.location.city}, <strong>{country}</strong></p>
              <button type="button" onClick={() => setPhase('guess')}>Start guessing</button>
            </div>
          ) : (
            <div className="profile-quiz__question">
              <h3 id="profile-quiz-question">Which country was on the profile?</h3>
              <div className="profile-quiz__choices">
                {round.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    disabled={phase === 'feedback'}
                    data-result={phase === 'feedback' && (
                      option === country ? 'correct' : option === answer ? 'incorrect' : undefined
                    ) || undefined}
                    onClick={() => chooseCountry(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p role="status">{phase === 'feedback' && (
                answer === country ? `Correct! The country was ${country}.` : `You chose ${answer}. The country was ${country}.`
              )}</p>
              {phase === 'feedback' && (
                <button type="button" onClick={nextRound}>
                  {index + 1 === rounds.length ? 'See results' : 'Next profile'}
                </button>
              )}
            </div>
          )}
        </section>
      )}

      <footer>Sample profiles from <a href="https://randomuser.me/">RandomUser</a></footer>
    </main>
  );
}
