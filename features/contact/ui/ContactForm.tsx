"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ContactForm.module.scss";

type ContactFormProps = {
  photographerName: string;
};

export default function ContactForm({ photographerName }: ContactFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeContactDialog = useCallback(() => {
    setIsOpen(false);
    triggerButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeContactDialog();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeContactDialog]);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const contactData = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    console.log("Message de contact :", contactData);

    closeContactDialog();
    event.currentTarget.reset();
  }

  return (
    <>
      <button
        ref={triggerButtonRef}
        type="button"
        className={styles.triggerButton}
        onClick={() => setIsOpen(true)}
      >
        Contactez-moi
      </button>

      {isOpen && (
        <div className={styles.modalOverlay} onClick={closeContactDialog}>
          <div
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h1 id="contact-title">
                Contactez-moi <br />
                <span>{photographerName}</span>
              </h1>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.closeButton}
                onClick={closeContactDialog}
                aria-label="Fermer le formulaire"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="firstName">Prénom</label>
                <input type="text" id="firstName" name="firstName" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="lastName">Nom</label>
                <input type="text" id="lastName" name="lastName" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="message">Votre message</label>
                <textarea id="message" name="message" rows={5} required />
              </div>
              <button type="submit" className={styles.submitButton}>
                Envoyer
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
