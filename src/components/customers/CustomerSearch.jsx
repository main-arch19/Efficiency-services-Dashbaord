import React, { useState, useEffect, useRef } from 'react'
import { INITIAL_CUSTOMERS, customerDisplayName } from '../../data/customerData'

/**
 * Customer Search panel (presentational).
 *
 * Renders the search row + results list inside the dashboard's existing card
 * frame. All data + the search side-effect live in the parent; this component
 * only emits intent:
 *   - onSearch(query)                      when the user searches
 *   - onAction({ type, clientId })         after the user CONFIRMS an action
 *
 * Buttons never fire actions directly — each opens an inline confirmation card
 * and nothing runs until the user explicitly confirms.
 *
 * Props:
 *   clients : Client[]   current search results
 *   loading : boolean
 *   error   : string?    optional error message
 *   onSearch(query)
 *   onAction({ type, clientId })
 */

const ACTIONS = {
  invoice:   { label: 'Send Invoice',   btnClass: 'btn-green', sentence: 'send an invoice to' },
  email:     { label: 'Send Email',     btnClass: 'btn-blue',  sentence: 'send an email to' },
  agreement: { label: 'Send Agreement', btnClass: 'btn-slate', sentence: 'send an agreement to' },
}

function IconMail() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function IconSearch() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function IconInvoice() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  )
}

function IconAgreement() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  )
}

function IconPlus() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ flexShrink: 0 }}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

// ── Inline confirm-before-act card ───────────────────────────────────────────
function ConfirmationCard({ actionType, clientName, onConfirm, onCancel }) {
  const confirmRef = useRef(null)
  const action = ACTIONS[actionType]

  // Move focus into the dialog when it opens so it's immediately keyboard-usable.
  useEffect(() => {
    confirmRef.current?.focus()
  }, [])

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      e.stopPropagation()
      onCancel()
    }
  }

  return (
    <div
      role="dialog"
      aria-label={`Confirm: ${action.label}`}
      onKeyDown={handleKeyDown}
      className="cs-confirm"
      style={{
        marginTop: 12,
        padding: '12px 14px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        animation: 'cs-expand 0.18s ease',
      }}
    >
      <p style={{
        margin: 0,
        marginBottom: 10,
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        color: 'var(--text-secondary)',
        lineHeight: 1.5,
      }}>
        Are you sure you want to {action.sentence}{' '}
        <strong style={{ color: 'var(--text-primary)' }}>{clientName}</strong>?
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          ref={confirmRef}
          className="btn btn-green"
          onClick={onConfirm}
          aria-label={`Confirm ${action.label.toLowerCase()} for ${clientName}`}
        >
          ✓ Confirm
        </button>
        <button
          className="btn cs-btn-ghost"
          onClick={onCancel}
          aria-label="Cancel"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

// ── Single client row ────────────────────────────────────────────────────────
function ClientCard({ client, pendingType, onOpenAction, onCancel, onConfirm }) {
  const name = customerDisplayName(client)
  const hasEmail = Boolean(client.email)
  const hasPhone = Boolean(client.phone)

  return (
    <div className="cs-row" style={{
      padding: '16px 0',
      borderBottom: '1px solid var(--border)',
      transition: 'background 0.15s ease',
    }}>
      {/* Name */}
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 15,
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: 6,
      }}>
        {name}
      </div>

      {/* Contact line */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        color: 'var(--text-secondary)',
        marginBottom: 12,
      }}>
        {hasEmail ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--color-blue)' }}><IconMail /></span>
            {client.email}
          </span>
        ) : (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            <span style={{ color: 'var(--text-muted)' }}><IconMail /></span>
            No Email
          </span>
        )}

        {hasPhone && (
          <>
            <span aria-hidden="true" style={{ color: 'var(--border)' }}>|</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: '#EC4899' }}><IconPhone /></span>
              {client.phone}
            </span>
          </>
        )}
      </div>

      {/* Action row */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          className="btn btn-green"
          onClick={() => onOpenAction('invoice')}
          aria-label={`Send invoice to ${name}`}
        >
          <IconInvoice /> {ACTIONS.invoice.label}
        </button>
        <button
          className="btn btn-blue"
          onClick={() => onOpenAction('email')}
          disabled={!hasEmail}
          title={hasEmail ? undefined : 'No email on file'}
          aria-label={hasEmail ? `Send email to ${name}` : `Send email to ${name} — no email on file`}
        >
          <IconMail /> {ACTIONS.email.label}
        </button>
        <button
          className="btn btn-slate"
          onClick={() => onOpenAction('agreement')}
          aria-label={`Send agreement to ${name}`}
        >
          <IconAgreement /> {ACTIONS.agreement.label}
        </button>
      </div>

      {/* Inline confirmation */}
      {pendingType && (
        <ConfirmationCard
          actionType={pendingType}
          clientName={name}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      )}
    </div>
  )
}

// ── Static template/preview row shown in the idle state ──────────────────────
// Mirrors ClientCard's layout exactly but with the photo's field-label
// placeholders. Decorative only: aria-hidden + non-focusable buttons.
function TemplateRow() {
  return (
    <div className="cs-row" aria-hidden="true" style={{
      padding: '16px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      {/* Name */}
      <div style={{
        fontFamily: 'var(--font-ui)',
        fontSize: 15,
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: 6,
      }}>
        Full Name - First Name Full Name - Last Name
      </div>

      {/* Contact line */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
        color: 'var(--text-secondary)',
        marginBottom: 12,
      }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ color: 'var(--color-blue)' }}><IconMail /></span>
          Email Address
        </span>
        <span style={{ color: 'var(--border)' }}>|</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ color: '#EC4899' }}><IconPhone /></span>
          Phone Number
        </span>
      </div>

      {/* Action row (visual only) */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-green" tabIndex={-1}>
          <IconInvoice /> Send Invoice
        </button>
        <button type="button" className="btn btn-blue" tabIndex={-1}>
          <IconMail /> Send Email
        </button>
        <button type="button" className="btn btn-slate" tabIndex={-1}>
          <IconAgreement /> Send Agreement
        </button>
      </div>
    </div>
  )
}

// ── Loading skeleton ─────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <div style={{
      padding: '16px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div className="cs-skeleton" style={{ width: '40%', height: 14, marginBottom: 10 }} />
      <div className="cs-skeleton" style={{ width: '65%', height: 11, marginBottom: 14 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <div className="cs-skeleton" style={{ width: 96, height: 30 }} />
        <div className="cs-skeleton" style={{ width: 96, height: 30 }} />
        <div className="cs-skeleton" style={{ width: 110, height: 30 }} />
      </div>
    </div>
  )
}

// ── Panel ────────────────────────────────────────────────────────────────────
export default function CustomerSearch({
  clients = [],
  loading = false,
  error,
  onSearch,
  onAction,
  onAddClient,
}) {
  const [query, setQuery] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [pending, setPending] = useState(null) // { clientId, type } | null

  function runSearch() {
    setPending(null)
    // An empty query stays in the idle state instead of reporting "no results".
    setHasSearched(query.trim().length > 0)
    onSearch?.(query)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      runSearch()
    }
  }

  function openAction(clientId, type) {
    setPending({ clientId, type })
  }

  function confirmAction() {
    if (pending) onAction?.({ type: pending.type, clientId: pending.clientId })
    setPending(null)
  }

  let body
  if (loading) {
    body = (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </div>
    )
  } else if (error) {
    body = (
      <div role="alert" style={{
        padding: '14px 16px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(239, 68, 68, 0.08)',
        border: '1px solid rgba(239, 68, 68, 0.35)',
        color: 'var(--color-red)',
        fontFamily: 'var(--font-ui)',
        fontSize: 13,
      }}>
        {error}
      </div>
    )
  } else if (!hasSearched) {
    body = <TemplateRow />
  } else if (clients.length === 0) {
    body = (
      <p style={{
        margin: 0,
        padding: '28px 16px',
        textAlign: 'center',
        fontFamily: 'var(--font-ui)',
        fontSize: 14,
        color: 'var(--text-muted)',
      }}>
        No clients match that search.
      </p>
    )
  } else {
    body = (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {clients.map(client => (
          <ClientCard
            key={client.id}
            client={client}
            pendingType={pending?.clientId === client.id ? pending.type : null}
            onOpenAction={(type) => openAction(client.id, type)}
            onCancel={() => setPending(null)}
            onConfirm={confirmAction}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="cs-root">
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 16,
      }}>
        <h2 style={{
          margin: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: 'var(--font-ui)',
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--color-green)',
          letterSpacing: '0.01em',
        }}>
          <span style={{ fontSize: 16 }} aria-hidden="true">◈</span>
          Search for Client
        </h2>
        <button
          type="button"
          className="cs-add-btn"
          onClick={() => onAddClient?.()}
          aria-label="Add client"
          title="Add client"
        >
          <IconPlus />
        </button>
      </div>

      {/* Search row */}
      <div className="cs-search-row" style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <label htmlFor="customer-search-input" className="cs-visually-hidden">
          Search clients by name, email, or phone number
        </label>
        <input
          id="customer-search-input"
          type="text"
          className="input-field"
          style={{ flex: '1 1 auto', minWidth: 0, fontFamily: 'var(--font-ui)' }}
          placeholder="Search name, email, or phone number..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Search clients by name, email, or phone number"
          autoComplete="off"
        />
        <button
          className="btn btn-green cs-search-btn"
          onClick={runSearch}
          disabled={loading}
          aria-label="Search database"
          style={{ flex: '0 0 auto', justifyContent: 'center' }}
        >
          {loading
            ? <><span className="cs-spinner" aria-hidden="true" /> Searching…</>
            : <><IconSearch /> Search Database</>}
        </button>
      </div>

      {/* Results */}
      {body}

      {/* Component-scoped styles: skeleton shimmer, spinner, focus rings,
          responsive stacking, ghost button. Kept local to avoid global churn. */}
      <style>{`
        .cs-visually-hidden {
          position: absolute;
          width: 1px; height: 1px;
          padding: 0; margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .cs-row:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .cs-btn-ghost {
          background: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--border);
        }
        .cs-btn-ghost:hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }

        .cs-root button:focus-visible,
        .cs-root .input-field:focus-visible {
          outline: 2px solid var(--color-green);
          outline-offset: 2px;
        }

        .cs-add-btn {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: none;
          background: var(--color-green);
          color: #000;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.15s ease;
          animation: cs-glow 2s ease-in-out infinite;
        }
        .cs-add-btn:hover {
          background: #0ea572;
          transform: scale(1.08);
        }

        .cs-spinner {
          width: 13px;
          height: 13px;
          border: 2px solid rgba(0, 0, 0, 0.25);
          border-top-color: #000;
          border-radius: 50%;
          animation: cs-spin 0.6s linear infinite;
        }

        .cs-skeleton {
          border-radius: var(--radius-sm);
          background: linear-gradient(
            90deg,
            var(--bg-card-hover) 25%,
            var(--border) 37%,
            var(--bg-card-hover) 63%
          );
          background-size: 400% 100%;
          animation: cs-shimmer 1.4s ease infinite;
        }

        @keyframes cs-spin { to { transform: rotate(360deg); } }
        @keyframes cs-shimmer {
          0%   { background-position: 100% 50%; }
          100% { background-position: 0 50%; }
        }
        @keyframes cs-expand {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes cs-glow {
          0%, 100% { box-shadow: 0 0 6px 1px rgba(16, 185, 129, 0.5); }
          50%      { box-shadow: 0 0 16px 6px rgba(16, 185, 129, 0.9); }
        }

        /* Button stacks below the input on narrow screens */
        @media (max-width: 600px) {
          .cs-search-row { flex-direction: column; }
          .cs-search-btn { width: 100%; }
        }
      `}</style>
    </div>
  )
}

// Default mock directory export so the panel can be previewed standalone.
export { INITIAL_CUSTOMERS }
