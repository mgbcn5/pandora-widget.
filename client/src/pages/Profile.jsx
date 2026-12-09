
import { useRef } from 'react';

import {
  User,
  Ruler,
  Sun,
  Moon,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

import PandoraLogo from '../components/PandoraLogo';

function Profile({ preferences, onChange }) {

  const dialogRef = useRef(null);

  const displayName = preferences.name.trim();

  const measurement = preferences.measurement ||
    (preferences.temperature === 'f'
      ? 'imperial'
      : 'metric');

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join('');

  // Update personal preferences
  function updatePreference(key, value) {
    onChange({
      ...preferences,
      [key]: value
    });
  }

  // Update measurement units
  function updateMeasurement(value) {
    onChange({
      ...preferences,
      measurement: value,
      temperature: value === 'imperial' ? 'f' : 'c'
    });
  }

  // Open reset confirmation
  function requestReset() {
    dialogRef.current?.showModal();
  }

  // Cancel reset
  function cancelReset() {
    dialogRef.current?.close();
  }

  // Reset preferences
  function resetPreferences() {
    dialogRef.current?.close();

    onChange({
      name: '',
      measurement: 'metric',
      temperature: 'c',
      theme: 'light'
    });
  }

  return (
    <main className="profile-page">

      <span className="eyebrow">
        MAKE IT YOURS
      </span>

      <h2>My profile</h2>

      <p className="profile-description">
        A little more you, a little less ordinary.
      </p>

      {/* Profile Card */}
      <section className="profile-card">

        <div
          className="profile-avatar"
          aria-hidden="true"
        >
          {initials ? (
            <span className="profile-initials">
              {initials}
            </span>
          ) : (
            <User size={30} />
          )}
        </div>

        <h3>
          {displayName
            ? `Hello, ${displayName}!`
            : 'Hello, there!'}
        </h3>

        <p>Your personal Pandora space</p>

      </section>

      {/* Personal Information */}
      <section className="profile-section">

        <h3>Personal information</h3>

        <div className="profile-settings-card">

          <label
            className="profile-label"
            htmlFor="profile-name"
          >
            <User size={17} />
            Your name
          </label>

          <input
            id="profile-name"
            className="profile-input"
            type="text"
            placeholder="What should I call you?"
            value={preferences.name}
            maxLength={40}
            onChange={e =>
              updatePreference('name', e.target.value)
            }
          />

          <p className="profile-field-hint">
            Pandora will use your name to make your
            experience a little more personal.
          </p>

        </div>

      </section>

      {/* Preferences */}
      <section className="profile-section">

        <h3>Preferences</h3>

        <div className="profile-settings-card">

          {/* Measurement Units */}
          <div className="preference-row">

            <div className="preference-label">

              <div className="preference-icon">
                <Ruler size={20} />
              </div>

              <div>
                <h4>Measurement units</h4>

                <p>
                  {measurement === 'metric'
                    ? 'Celsius, km/h'
                    : 'Fahrenheit, mph'}
                </p>
              </div>

            </div>

            <div
              className="preference-toggle"
              role="group"
              aria-label="Measurement units"
            >

              <button
                type="button"
                className={
                  measurement === 'metric'
                    ? 'selected'
                    : ''
                }
                aria-pressed={
                  measurement === 'metric'
                }
                onClick={() =>
                  updateMeasurement('metric')
                }
              >
                Metric
              </button>

              <button
                type="button"
                className={
                  measurement === 'imperial'
                    ? 'selected'
                    : ''
                }
                aria-pressed={
                  measurement === 'imperial'
                }
                onClick={() =>
                  updateMeasurement('imperial')
                }
              >
                Imperial
              </button>

            </div>

          </div>

          {/* Appearance */}
          <div className="preference-row">

            <div className="preference-label">

              <div className="preference-icon">
                {preferences.theme === 'dark' ? (
                  <Moon size={20} />
                ) : (
                  <Sun size={20} />
                )}
              </div>

              <div>
                <h4>Appearance</h4>
                <p>Choose your preferred theme</p>
              </div>

            </div>

            <div
              className="preference-toggle"
              role="group"
              aria-label="Appearance"
            >

              <button
                type="button"
                className={
                  preferences.theme === 'light'
                    ? 'selected'
                    : ''
                }
                aria-pressed={
                  preferences.theme === 'light'
                }
                onClick={() =>
                  updatePreference('theme', 'light')
                }
              >
                Light
              </button>

              <button
                type="button"
                className={
                  preferences.theme === 'dark'
                    ? 'selected'
                    : ''
                }
                aria-pressed={
                  preferences.theme === 'dark'
                }
                onClick={() =>
                  updatePreference('theme', 'dark')
                }
              >
                Dark
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Automatically Saved */}
      <div className="preferences-saved">
        <CheckCircle2 size={15} />
        Preferences are saved automatically
      </div>

      {/* Reset Preferences */}
      <button
        type="button"
        className="reset-preferences"
        onClick={requestReset}
      >
        <RotateCcw size={16} />
        Reset preferences
      </button>

      {/* About Pandora */}
      <section className="profile-about">

        <PandoraLogo size={32} />

        <h3>Pandora</h3>

        <p>Your everyday, made easier.</p>

        <small>Version 1.0</small>

      </section>

      {/* Reset Confirmation */}
      <dialog
        ref={dialogRef}
        className="delete-dialog"
        aria-labelledby="reset-title"
        aria-describedby="reset-description"
      >

        <div className="delete-dialog-icon">
          <RotateCcw size={25} />
        </div>

        <h3 id="reset-title">
          Reset preferences?
        </h3>

        <p id="reset-description">
          Your name, measurement units and appearance
          will return to their default settings.
          Your conversations and saved responses
          will not be affected.
        </p>

        <div className="delete-dialog-actions">

          <button
            type="button"
            className="cancel-delete"
            onClick={cancelReset}
            autoFocus
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete"
            onClick={resetPreferences}
          >
            Reset
          </button>

        </div>

      </dialog>

    </main>
  );
}

export default Profile;
