/**
 * Limits for files attached to the enquiry form. The server (api/enquiry.ts) enforces the same values;
 * keep both in step. Vercel functions accept request bodies up to 4.5 MB, so files stay under 4 MB in total.
 */
export const ATTACHMENT_LIMITS = {
  maxFiles: 5,
  totalBytes: 4 * 1024 * 1024,
  extensions: ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'doc', 'docx'],
} as const;

/** Value for the file input's accept attribute. */
export const ATTACHMENT_ACCEPT = ATTACHMENT_LIMITS.extensions.map((ext) => '.' + ext).join(',');
