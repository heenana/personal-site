import { FC } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import styles from './ContactForm.module.css';

const ContactForm: FC = () => {
  const [state, handleSubmit] = useForm('xkovygyz');

  if (state.succeeded) {
    return (
      <div className={styles.submission}>
        <p className={styles.thanks}>Thank you!</p>
        <p>
          Your message has been received, and I&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.salutation}>Dear Heena,</p>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="email">
          Your email
        </label>
        <input
          required
          className={styles.input}
          id="email"
          name="email"
          placeholder="you@example.com"
          type="email"
        />
        <ValidationError
          className={styles.error}
          errors={state.errors}
          field="email"
          prefix="Email"
        />
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="message">
          Message
        </label>
        <textarea
          required
          className={styles.textarea}
          id="message"
          name="message"
          placeholder="Write your note here…"
          rows={6}
        />
        <ValidationError
          className={styles.error}
          errors={state.errors}
          field="message"
          prefix="Message"
        />
      </div>
      <button
        className={styles.submitButton}
        disabled={state.submitting}
        type="submit"
      >
        Send message <span aria-hidden="true">→</span>
      </button>
    </form>
  );
};

export default ContactForm;
