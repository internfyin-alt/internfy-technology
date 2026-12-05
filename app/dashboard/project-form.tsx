'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { projectScreenshotBucket } from '@/lib/projects';
import { db } from '@/lib/supabase';

const extensions: Partial<Record<string, string>> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};
const maxScreenshotSize = 3 * 1024 * 1024;

export default function ProjectForm() {
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = String(fields.get('title')).trim();
    const category = String(fields.get('category')).trim();
    const description = String(fields.get('description')).trim();
    const projectUrl = String(fields.get('project_url')).trim();
    const screenshot = fields.get('screenshot');
    const extension = screenshot instanceof File ? extensions[screenshot.type] : undefined;
    setError('');
    setStatus('');

    if (!title || !category) {
      setError('Enter a project name and category.');
      return;
    }
    if (!(screenshot instanceof File) || !extension || !screenshot.size || screenshot.size > maxScreenshotSize) {
      setError('Choose a JPG, PNG, or WebP screenshot up to 3 MB.');
      return;
    }
    if (projectUrl && !/^https?:\/\//i.test(projectUrl)) {
      setError('Enter a live link that begins with https:// or http://.');
      return;
    }

    submitting.current = true;
    setBusy(true);
    try {
      const client = db();
      const bucket = client.storage.from(projectScreenshotBucket);
      const screenshotPath = `${crypto.randomUUID()}.${extension}`;
      const upload = await bucket.upload(screenshotPath, screenshot, { contentType: screenshot.type });
      if (upload.error) throw new Error(upload.error.message);

      const saved = await client.from('completed_projects').insert({
        title,
        category,
        description,
        project_url: projectUrl || null,
        screenshot_path: screenshotPath,
      });
      if (saved.error) {
        const { data, error: lookupError } = await client.from('completed_projects')
          .select('id').eq('screenshot_path', screenshotPath).maybeSingle();
        if (!data) {
          if (!lookupError && saved.status >= 400 && saved.status < 500) {
            await bucket.remove([screenshotPath]);
          }
          throw new Error(saved.error.message);
        }
      }

      form.reset();
      setStatus(`${title} is published.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not publish the project.');
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <form className="card form" onSubmit={publish} aria-busy={busy}>
      <h3>Add a completed project</h3>
      <div className="fields">
        <label>Project name<input name="title" maxLength={120} required /></label>
        <label>Category<input name="category" maxLength={80} required /></label>
        <label>Live website URL (optional)<input name="project_url" type="url" maxLength={2048} placeholder="https://" /></label>
        <label>
          Project screenshot
          <input name="screenshot" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="screenshot-help" required />
          <small id="screenshot-help">JPG, PNG, or WebP up to 3 MB.</small>
        </label>
      </div>
      <label>Description (optional)<textarea name="description" maxLength={600} /></label>
      <div className="actions project-form-actions">
        <button className="btn" disabled={busy}>{busy ? 'Publishing…' : 'Publish project'}</button>
        <Link className="btn outline" href="/#projects">View gallery</Link>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <p role="status">{status}</p>
    </form>
  );
}
