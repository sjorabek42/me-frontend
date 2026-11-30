'use client';

import { useEffect, useState } from 'react';
import { Plus, Save, Trash2, Upload } from 'lucide-react';
import { apiRequest, clientUploadMedia } from '@/lib/api';
import type {
  Certification,
  Education,
  Experience,
  PortfolioOverview,
  Project,
  SiteProfile,
  Skill
} from '@/lib/types';

type Tab = 'profile' | 'projects' | 'skills' | 'resume' | 'security';

export default function AdminPortfolioPage() {
  const [tab, setTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState<SiteProfile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [notice, setNotice] = useState('');

  // Quick-add forms state
  const [newProj, setNewProj] = useState({
    title: '',
    summary: '',
    category: 'Web Application',
    techStack: '',
    liveUrl: '',
    repoUrl: '',
    coverImageUrl: '',
    featured: true
  });

  const [newSkill, setNewSkill] = useState({
    name: '',
    category: 'backend' as Skill['category'],
    proficiency: 85,
    level: 'advanced' as Skill['level'],
    yearsOfExperience: 2
  });

  const [newExp, setNewExp] = useState({
    company: '',
    role: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    summary: '',
    technologies: ''
  });

  const [newEdu, setNewEdu] = useState({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: ''
  });

  const [newCert, setNewCert] = useState({
    name: '',
    issuer: '',
    issueDate: '',
    credentialUrl: ''
  });

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: ''
  });

  async function loadAll() {
    const [overview, adminProjects] = await Promise.all([
      apiRequest<{ data: PortfolioOverview }>('/api/v1/portfolio'),
      apiRequest<{ data: Project[] }>('/api/v1/admin/portfolio/projects', { auth: true })
    ]);
    setProfile(overview.data.profile);
    setSkills(overview.data.skills);
    setExperience(overview.data.experience);
    setEducation(overview.data.education);
    setCertifications(overview.data.certifications);
    setProjects(adminProjects.data);
  }

  useEffect(() => {
    void loadAll();
  }, []);

  function flash(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    await apiRequest('/api/v1/admin/profile', {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({
        fullName: profile.fullName,
        headline: profile.headline,
        shortBio: profile.shortBio,
        bio: profile.bio,
        avatarUrl: profile.avatarUrl,
        location: profile.location,
        email: profile.email,
        phone: profile.phone,
        availableForHire: profile.availableForHire,
        availabilityLabel: profile.availabilityLabel,
        resumeUrl: profile.resumeUrl,
        socialLinks: profile.socialLinks,
        seo: profile.seo
      })
    });
    flash('Profile & SEO updated!');
  }

  async function uploadProfileFile(
    file: File | undefined,
    field: 'avatarUrl' | 'resumeUrl'
  ) {
    if (!file || !profile) return;
    const uploaded = await clientUploadMedia([file]);
    const url = uploaded[0]?.url;
    if (url) {
      setProfile({ ...profile, [field]: url });
      flash('Uploaded! Remember to click Save Profile.');
    }
  }

  async function addProject(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/admin/portfolio/projects', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        ...newProj,
        techStack: newProj.techStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      })
    });
    setNewProj({
      title: '',
      summary: '',
      category: 'Web Application',
      techStack: '',
      liveUrl: '',
      repoUrl: '',
      coverImageUrl: '',
      featured: true
    });
    await loadAll();
    flash('Project created!');
  }

  async function deleteItem(path: string) {
    await apiRequest(path, { method: 'DELETE', auth: true });
    await loadAll();
    flash('Deleted.');
  }

  async function addSkill(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/admin/portfolio/skills', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(newSkill)
    });
    setNewSkill({
      name: '',
      category: 'backend',
      proficiency: 85,
      level: 'advanced',
      yearsOfExperience: 2
    });
    await loadAll();
    flash('Skill added!');
  }

  async function addExperience(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/admin/portfolio/experience', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        company: newExp.company,
        role: newExp.role,
        location: newExp.location,
        startDate: newExp.startDate,
        endDate: newExp.current || !newExp.endDate ? null : newExp.endDate,
        current: newExp.current,
        summary: newExp.summary,
        technologies: newExp.technologies
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      })
    });
    setNewExp({
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      summary: '',
      technologies: ''
    });
    await loadAll();
    flash('Experience added!');
  }

  async function addEducation(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/admin/portfolio/education', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        ...newEdu,
        endDate: newEdu.endDate || null
      })
    });
    setNewEdu({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: ''
    });
    await loadAll();
    flash('Education added!');
  }

  async function addCertification(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/admin/portfolio/certifications', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(newCert)
    });
    setNewCert({ name: '', issuer: '', issueDate: '', credentialUrl: '' });
    await loadAll();
    flash('Certification added!');
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    await apiRequest('/api/v1/auth/password', {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify(passwords)
    });
    setPasswords({ currentPassword: '', newPassword: '' });
    flash('Password updated!');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Portfolio, Resume & Profile</h1>
        {notice && (
          <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-xs text-emerald-600 dark:text-emerald-400">
            {notice}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {(
          [
            ['profile', 'Profile & SEO'],
            ['projects', 'Projects'],
            ['skills', 'Skills'],
            ['resume', 'Experience / Education'],
            ['security', 'Security']
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-lg px-3 py-1.5 ${
              tab === key
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'border border-[var(--border)] text-[var(--text-muted)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'profile' && profile && (
        <form onSubmit={saveProfile} className="space-y-5 rounded-xl border border-[var(--border)] p-5 text-xs">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span>Full Name</span>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span>Headline</span>
              <input
                type="text"
                value={profile.headline}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span>Short Bio (Hero)</span>
            <input
              type="text"
              value={profile.shortBio}
              onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
            />
          </label>

          <label className="block space-y-1">
            <span>Full Bio (Resume Summary)</span>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-1">
              <span>Location</span>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span>Public Email</span>
              <input
                type="text"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </label>
            <label className="space-y-1">
              <span>Availability Label</span>
              <input
                type="text"
                value={profile.availabilityLabel}
                onChange={(e) => setProfile({ ...profile, availabilityLabel: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <span>Avatar URL</span>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={profile.avatarUrl}
                  onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })}
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <label className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border)] px-3 py-2">
                  <Upload className="h-3.5 w-3.5" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => uploadProfileFile(e.target.files?.[0], 'avatarUrl')}
                  />
                </label>
              </div>
            </div>

            <div className="space-y-1">
              <span>Resume PDF URL</span>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={profile.resumeUrl}
                  onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <label className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border)] px-3 py-2">
                  <Upload className="h-3.5 w-3.5" />
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => uploadProfileFile(e.target.files?.[0], 'resumeUrl')}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {(['github', 'linkedin', 'telegram', 'twitter', 'youtube', 'website'] as const).map((net) => (
              <label key={net} className="space-y-1">
                <span className="capitalize">{net} URL</span>
                <input
                  type="text"
                  value={profile.socialLinks?.[net] || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      socialLinks: { ...profile.socialLinks, [net]: e.target.value }
                    })
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </label>
            ))}
          </div>

          <div className="space-y-3 border-t border-[var(--border)] pt-4">
            <p className="font-semibold">Global SEO (Google / Yandex / Social Cards)</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1">
                <span>Site Title</span>
                <input
                  type="text"
                  value={profile.seo?.siteTitle || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      seo: { ...profile.seo, siteTitle: e.target.value }
                    })
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </label>
              <label className="space-y-1">
                <span>Site Description</span>
                <input
                  type="text"
                  value={profile.seo?.siteDescription || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      seo: { ...profile.seo, siteDescription: e.target.value }
                    })
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
          >
            <Save className="h-3.5 w-3.5" /> Save Profile & SEO
          </button>
        </form>
      )}

      {tab === 'projects' && (
        <div className="space-y-6">
          <form onSubmit={addProject} className="space-y-3 rounded-xl border border-[var(--border)] p-4 text-xs">
            <p className="font-semibold">Add New Project</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Project Title *"
                value={newProj.title}
                onChange={(e) => setNewProj({ ...newProj, title: e.target.value })}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
              <input
                type="text"
                placeholder="Category (e.g. Backend, SaaS)"
                value={newProj.category}
                onChange={(e) => setNewProj({ ...newProj, category: e.target.value })}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Short Summary *"
              value={newProj.summary}
              onChange={(e) => setNewProj({ ...newProj, summary: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
            />
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Tech stack (comma separated)"
                value={newProj.techStack}
                onChange={(e) => setNewProj({ ...newProj, techStack: e.target.value })}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
              <input
                type="text"
                placeholder="Live Demo URL"
                value={newProj.liveUrl}
                onChange={(e) => setNewProj({ ...newProj, liveUrl: e.target.value })}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
              <input
                type="text"
                placeholder="GitHub Repo URL"
                value={newProj.repoUrl}
                onChange={(e) => setNewProj({ ...newProj, repoUrl: e.target.value })}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Project
            </button>
          </form>

          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
            {projects.map((p) => (
              <div key={p._id} className="flex items-center justify-between p-4 text-xs">
                <div>
                  <p className="font-medium text-sm">{p.title}</p>
                  <p className="text-[var(--text-muted)]">{p.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteItem(`/api/v1/admin/portfolio/projects/${p._id}`)}
                  className="rounded p-1.5 text-red-500 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'skills' && (
        <div className="space-y-6">
          <form onSubmit={addSkill} className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] p-4 text-xs">
            <input
              type="text"
              required
              placeholder="Skill name (e.g. Node.js)"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
            />
            <select
              value={newSkill.category}
              onChange={(e) =>
                setNewSkill({ ...newSkill, category: e.target.value as Skill['category'] })
              }
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
            >
              {['backend', 'frontend', 'database', 'devops', 'mobile', 'tools', 'other'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              max={100}
              value={newSkill.proficiency}
              onChange={(e) => setNewSkill({ ...newSkill, proficiency: Number(e.target.value) })}
              className="w-20 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Skill
            </button>
          </form>

          <div className="grid gap-2 sm:grid-cols-2">
            {skills.map((s) => (
              <div
                key={s._id}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-medium">{s.name}</span>{' '}
                  <span className="text-[var(--text-muted)]">({s.category} · {s.proficiency}%)</span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteItem(`/api/v1/admin/portfolio/skills/${s._id}`)}
                  className="text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'resume' && (
        <div className="space-y-8 text-xs">
          {/* Experience */}
          <div className="space-y-3">
            <form onSubmit={addExperience} className="space-y-3 rounded-xl border border-[var(--border)] p-4">
              <p className="font-semibold">Add Work Experience</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Company *"
                  value={newExp.company}
                  onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Role *"
                  value={newExp.role}
                  onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="date"
                  required
                  value={newExp.startDate}
                  onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="date"
                  disabled={newExp.current}
                  value={newExp.endDate}
                  onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newExp.current}
                  onChange={(e) => setNewExp({ ...newExp, current: e.target.checked })}
                />
                <span>Currently working here</span>
              </label>
              <textarea
                rows={2}
                placeholder="Summary"
                value={newExp.summary}
                onChange={(e) => setNewExp({ ...newExp, summary: e.target.value })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5"
              />
              <button
                type="submit"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
              >
                Add Experience
              </button>
            </form>

            {experience.map((e) => (
              <div key={e._id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3">
                <span><strong>{e.role}</strong> at {e.company}</span>
                <button
                  type="button"
                  onClick={() => deleteItem(`/api/v1/admin/portfolio/experience/${e._id}`)}
                  className="text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <form onSubmit={addEducation} className="space-y-3 rounded-xl border border-[var(--border)] p-4">
              <p className="font-semibold">Add Education</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Institution *"
                  value={newEdu.institution}
                  onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Degree *"
                  value={newEdu.degree}
                  onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Field of Study"
                  value={newEdu.fieldOfStudy}
                  onChange={(e) => setNewEdu({ ...newEdu, fieldOfStudy: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="date"
                  required
                  value={newEdu.startDate}
                  onChange={(e) => setNewEdu({ ...newEdu, startDate: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
              >
                Add Education
              </button>
            </form>

            {education.map((ed) => (
              <div key={ed._id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3">
                <span><strong>{ed.degree}</strong> — {ed.institution}</span>
                <button
                  type="button"
                  onClick={() => deleteItem(`/api/v1/admin/portfolio/education/${ed._id}`)}
                  className="text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <form onSubmit={addCertification} className="space-y-3 rounded-xl border border-[var(--border)] p-4">
              <p className="font-semibold">Add Certification</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Certification Name *"
                  value={newCert.name}
                  onChange={(e) => setNewCert({ ...newCert, name: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Issuer *"
                  value={newCert.issuer}
                  onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="date"
                  required
                  value={newCert.issueDate}
                  onChange={(e) => setNewCert({ ...newCert, issueDate: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
                <input
                  type="url"
                  placeholder="Credential URL"
                  value={newCert.credentialUrl}
                  onChange={(e) => setNewCert({ ...newCert, credentialUrl: e.target.value })}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
              >
                Add Certification
              </button>
            </form>

            {certifications.map((c) => (
              <div key={c._id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3">
                <span><strong>{c.name}</strong> — {c.issuer}</span>
                <button
                  type="button"
                  onClick={() => deleteItem(`/api/v1/admin/portfolio/certifications/${c._id}`)}
                  className="text-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'security' && (
        <form onSubmit={updatePassword} className="max-w-md space-y-4 rounded-xl border border-[var(--border)] p-5 text-xs">
          <p className="font-semibold">Change Owner Password</p>
          <input
            type="password"
            required
            placeholder="Current password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="New password (min 8 chars)"
            value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)]"
          >
            Update Password
          </button>
        </form>
      )}
    </div>
  );
}
