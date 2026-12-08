'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, Building2, Camera, Check, ChevronDown, LockKeyhole, Mail, Pencil, Phone, ShieldCheck, UserRound, X } from 'lucide-react'

export default function ProfilePage() {
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Aarav Mehta',
    email: 'aarav@mehtaassociates.in',
    phone: '+91 98765 43210',
    role: 'Firm administrator',
    workspace: 'Mehta & Associates',
  })
  const [draft, setDraft] = useState(profile)

  const beginEditing = () => {
    setDraft(profile)
    setEditing(true)
    setSaved(false)
  }

  const cancelEditing = () => {
    setDraft(profile)
    setEditing(false)
  }

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProfile(draft)
    setEditing(false)
    setSaved(true)
  }

  return (
    <div className="profile-page">
      <header className="profile-topbar">
        <Link href="/" className="profile-brand" aria-label="Back to portfolio overview">
          <span className="brand-mark">s</span>
          <span><strong>societybooks</strong><small>MEHTA &amp; ASSOCIATES</small></span>
        </Link>
        <Link href="/profile" className="user-menu user-menu-link profile-menu-active" aria-label="Aarav Mehta profile">
          <span className="avatar">{profile.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>
          <span className="user-copy"><strong>{profile.name}</strong><span>{profile.role}</span></span>
          <ChevronDown size={14} />
        </Link>
      </header>

      <main className="profile-content">
        <Link href="/" className="profile-back"><ArrowLeft size={16} /> Back to portfolio</Link>

        {saved && <div className="profile-save-notice"><Check size={16} /> Profile changes saved successfully.</div>}

        <section className="profile-hero">
          <div className="profile-avatar-wrap">
            <span className="profile-avatar">{profile.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</span>
            <button type="button" className="profile-avatar-edit" aria-label="Change profile photo" title="Change profile photo"><Camera size={14} /></button>
          </div>
          <div className="profile-identity">
            <span className="profile-eyebrow">FIRM PROFILE</span>
            <h1>{profile.name}</h1>
            <p>{profile.role} · {profile.workspace}</p>
          </div>
          {!editing && <button type="button" className="button-primary profile-edit-button" onClick={beginEditing}><Pencil size={15} /> Edit profile</button>}
        </section>

        {editing ? (
          <form className="profile-edit-layout" onSubmit={saveProfile}>
            <section className="profile-card profile-edit-form">
              <div className="profile-card-heading profile-edit-heading">
                <div>
                  <span className="profile-section-eyebrow">PROFILE SETTINGS</span>
                  <h2>Edit profile</h2>
                  <p>Keep your account and firm details up to date</p>
                </div>
                <span className="profile-draft-state"><span /> Unsaved changes</span>
              </div>

              <div className="profile-edit-body">
                <div className="profile-photo-section">
                  <div className="profile-photo-preview">
                    <span>{draft.name.trim() ? draft.name.split(' ').map((word) => word[0]).join('').slice(0, 2) : 'AM'}</span>
                    <button type="button" aria-label="Change profile photo" title="Change profile photo"><Camera size={15} /></button>
                  </div>
                  <div>
                    <strong>Profile photo</strong>
                    <p>Use a clear photo of yourself</p>
                    <button type="button" className="profile-photo-action"><Camera size={14} /> Change photo</button>
                  </div>
                </div>

                <div className="profile-form-section">
                  <div className="profile-form-section-heading">
                    <div><UserRound size={16} /></div>
                    <span><strong>Personal details</strong><small>Information used throughout your workspace</small></span>
                  </div>
                  <div className="profile-form-grid">
                    <label><span>Full name</span><div className="profile-input"><UserRound size={16} /><input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required /></div></label>
                    <label><span>Phone number</span><div className="profile-input"><Phone size={16} /><input value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} /></div></label>
                    <label className="profile-form-span"><span>Email address</span><div className="profile-input"><Mail size={16} /><input type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} required /></div></label>
                  </div>
                </div>

                <div className="profile-form-section">
                  <div className="profile-form-section-heading">
                    <div><Building2 size={16} /></div>
                    <span><strong>Workspace details</strong><small>Your role and access within the firm</small></span>
                  </div>
                  <div className="profile-form-grid">
                    <label><span>Role</span><div className="profile-input"><ShieldCheck size={16} /><select value={draft.role} onChange={(event) => setDraft({ ...draft, role: event.target.value })}><option>Firm administrator</option><option>Audit manager</option><option>Accountant</option><option>Auditor</option></select><ChevronDown size={14} /></div></label>
                    <label><span>Workspace</span><div className="profile-input"><Building2 size={16} /><input value={draft.workspace} onChange={(event) => setDraft({ ...draft, workspace: event.target.value })} /></div></label>
                  </div>
                </div>
              </div>

              <div className="profile-form-actions">
                <button type="button" className="button-secondary" onClick={cancelEditing}>Cancel</button>
                <button type="submit" className="button-primary"><Check size={16} /> Save changes</button>
              </div>
            </section>

            <aside className="profile-edit-preview">
              <div className="profile-preview-card">
                <span className="profile-preview-label">LIVE PREVIEW</span>
                <div className="profile-preview-avatar">{draft.name.trim() ? draft.name.split(' ').map((word) => word[0]).join('').slice(0, 2) : 'AM'}</div>
                <h3>{draft.name || 'Aarav Mehta'}</h3>
                <p>{draft.role}</p>
                <div className="profile-preview-divider" />
                <div className="profile-preview-row"><Mail size={14} /><span>{draft.email || 'Email address'}</span></div>
                <div className="profile-preview-row"><Building2 size={14} /><span>{draft.workspace || 'Workspace'}</span></div>
                <span className="profile-preview-status"><span /> Active account</span>
              </div>
              <div className="profile-edit-tip"><LockKeyhole size={16} /><div><strong>Account security</strong><p>Changes to your role may affect workspace access.</p></div></div>
            </aside>
          </form>
        ) : (
          <div className="profile-layout">
            <section className="profile-card profile-details-card">
              <div className="profile-card-heading">
                <div><h2>Profile details</h2><p>Your account and workspace information</p></div>
                <span className="profile-status"><span className="profile-status-dot" /> Active</span>
              </div>
              <div className="profile-details-grid">
                <div><span>Email address</span><strong><Mail size={16} /> {profile.email}</strong></div>
                <div><span>Phone number</span><strong><Phone size={16} /> {profile.phone}</strong></div>
                <div><span>Role</span><strong><ShieldCheck size={16} /> {profile.role}</strong></div>
                <div><span>Workspace</span><strong><Building2 size={16} /> {profile.workspace}</strong></div>
              </div>
            </section>

            <aside className="profile-side">
              <section className="profile-card security-card-profile">
                <div className="security-card-icon"><LockKeyhole size={18} /></div>
                <div><h2>Account security</h2><p>Your account has two-factor authentication enabled.</p></div>
                <button type="button" className="text-link">Manage security <ChevronDown size={13} /></button>
              </section>
              <section className="profile-card workspace-card-profile">
                <div className="workspace-card-title"><span>Workspace access</span><strong>Administrator</strong></div>
                <div className="workspace-meter"><i /></div>
                <p>Full access to 24 societies</p>
              </section>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}
