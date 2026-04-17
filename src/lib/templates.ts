import { SignatureData } from './types';

function escHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function socialIcon(label: string, color: string): string {
  const icons: Record<string, string> = {
    linkedin: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">in</span>`,
    twitter: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">𝕏</span>`,
    github: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">GH</span>`,
    instagram: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">IG</span>`,
    facebook: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">FB</span>`,
    youtube: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">YT</span>`,
    dribbble: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">DR</span>`,
    tiktok: `<span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:${color};color:#fff;border-radius:3px;font-size:10px;font-weight:bold;font-family:Arial,sans-serif;">TT</span>`,
  };
  return icons[label] || '';
}

function buildSocialLinks(data: SignatureData): string {
  const links = Object.entries(data.socialLinks).filter(([, url]) => url.trim());
  if (links.length === 0) return '';
  return `<div style="margin-top:8px;display:flex;gap:6px;align-items:center;">${links.map(([platform, url]) => `<a href="${escHtml(url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-block;">${socialIcon(platform, data.primaryColor)}</a>`).join(' ')}</div>`;
}

function buildPhoto(data: SignatureData): string {
  if (!data.photoUrl) return '';
  return `<td style="vertical-align:top;padding-right:16px;"><img src="${escHtml(data.photoUrl)}" alt="${escHtml(data.fullName)}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:2px solid ${data.primaryColor};" /></td>`;
}

const templates: Record<string, (d: SignatureData) => string> = {
  classic: (d) => {
    const nameSize = d.fontSize + 4;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:500px;">
  <tr>${buildPhoto(d)}<td style="vertical-align:top;">
    <div style="font-size:${nameSize}px;font-weight:bold;color:#111;margin-bottom:2px;">${escHtml(d.fullName)}</div>
    ${d.jobTitle ? `<div style="color:${d.primaryColor};font-weight:600;margin-bottom:4px;">${escHtml(d.jobTitle)}${d.company ? ` at ${escHtml(d.company)}` : ''}</div>` : ''}
    ${d.company && !d.jobTitle ? `<div style="color:${d.primaryColor};font-weight:600;margin-bottom:4px;">${escHtml(d.company)}</div>` : ''}
    ${d.department ? `<div style="color:#666;font-size:${d.fontSize - 1}px;margin-bottom:6px;">${escHtml(d.department)}</div>` : ''}
    <div style="border-top:2px solid ${d.primaryColor};padding-top:6px;margin-top:4px;">
      ${d.email ? `<div style="margin-bottom:2px;">✉ <a href="mailto:${escHtml(d.email)}" style="color:#555;text-decoration:none;">${escHtml(d.email)}</a></div>` : ''}
      ${d.phone ? `<div style="margin-bottom:2px;">📱 ${escHtml(d.phone)}</div>` : ''}
      ${d.website ? `<div style="margin-bottom:2px;">🌐 <a href="${escHtml(d.website)}" target="_blank" rel="noopener" style="color:#555;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a></div>` : ''}
      ${d.address ? `<div style="margin-bottom:2px;">📍 ${escHtml(d.address)}</div>` : ''}
    </div>
    ${buildSocialLinks(d)}
  </td></tr>
</table>`;
  },

  modern: (d) => {
    const nameSize = d.fontSize + 5;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:500px;">
  <tr>${buildPhoto(d)}<td style="vertical-align:top;">
    <div style="font-size:${nameSize}px;font-weight:700;color:#111;margin-bottom:1px;">${escHtml(d.fullName)}</div>
    <div style="display:inline-block;background:${d.primaryColor};color:#fff;padding:2px 10px;border-radius:12px;font-size:${d.fontSize - 1}px;font-weight:600;margin-bottom:6px;">
      ${[d.jobTitle, d.company].filter(Boolean).map(escHtml).join(' · ')}
    </div>
    ${d.bio ? `<div style="color:#666;font-style:italic;margin-bottom:6px;font-size:${d.fontSize - 1}px;">"${escHtml(d.bio)}"</div>` : ''}
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;">
      ${d.email ? `<a href="mailto:${escHtml(d.email)}" style="color:${d.primaryColor};text-decoration:none;font-weight:500;">${escHtml(d.email)}</a>` : ''}
      ${d.phone ? `<span style="color:#666;">${escHtml(d.phone)}</span>` : ''}
      ${d.website ? `<a href="${escHtml(d.website)}" target="_blank" rel="noopener" style="color:${d.primaryColor};text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a>` : ''}
    </div>
    ${buildSocialLinks(d)}
  </td></tr>
</table>`;
  },

  minimal: (d) => {
    const nameSize = d.fontSize + 3;
    const parts = [d.jobTitle, d.company].filter(Boolean).map(escHtml);
    return `<div style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:420px;">
  <div style="font-size:${nameSize}px;font-weight:600;color:#111;">${escHtml(d.fullName)}</div>
  ${parts.length > 0 ? `<div style="color:#888;margin-top:2px;">${parts.join(' · ')}</div>` : ''}
  <div style="border-top:1px solid #e5e5e5;margin:8px 0;"></div>
  <div style="color:#555;font-size:${d.fontSize - 1}px;">
    ${[d.email ? `<a href="mailto:${escHtml(d.email)}" style="color:#555;text-decoration:none;">${escHtml(d.email)}</a>` : '', d.phone, d.website ? `<a href="${escHtml(d.website)}" target="_blank" rel="noopener" style="color:#555;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a>` : ''].filter(Boolean).join(' · ')}
  </div>
</div>`;
  },

  compact: (d) => {
    const nameSize = d.fontSize + 2;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:480px;">
  <tr>
    <td style="vertical-align:middle;padding-right:12px;">
      <div style="font-size:${nameSize}px;font-weight:700;color:#111;">${escHtml(d.fullName)}</div>
      <div style="color:${d.primaryColor};font-weight:500;font-size:${d.fontSize - 1}px;">${[d.jobTitle, d.company].filter(Boolean).map(escHtml).join(' · ')}</div>
      <div style="color:#777;font-size:${d.fontSize - 2}px;margin-top:3px;">
        ${[d.email ? `<a href="mailto:${escHtml(d.email)}" style="color:#777;text-decoration:none;">${escHtml(d.email)}</a>` : '', d.phone, d.website ? `<a href="${escHtml(d.website)}" target="_blank" rel="noopener" style="color:#777;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a>` : ''].filter(Boolean).join(' · ')}
      </div>
    </td>
  </tr>
</table>`;
  },

  creative: (d) => {
    const nameSize = d.fontSize + 6;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:500px;">
  <tr>
    ${d.photoUrl ? `<td style="vertical-align:top;padding-right:16px;">
      <div style="width:80px;height:80px;border-radius:12px;overflow:hidden;border:3px solid ${d.primaryColor};">
        <img src="${escHtml(d.photoUrl)}" alt="${escHtml(d.fullName)}" style="width:100%;height:100%;object-fit:cover;" />
      </div>
    </td>` : ''}
    <td style="vertical-align:top;">
      <div style="font-size:${nameSize}px;font-weight:800;background:linear-gradient(135deg,${d.primaryColor},#a855f7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">${escHtml(d.fullName)}</div>
      <div style="font-weight:600;color:#555;margin-bottom:4px;">${[d.jobTitle, d.company].filter(Boolean).map(escHtml).join(' · ')}</div>
      ${d.bio ? `<div style="color:#888;font-size:${d.fontSize - 1}px;margin-bottom:6px;">${escHtml(d.bio)}</div>` : ''}
      <div style="background:#f8f8f8;border-radius:8px;padding:8px 12px;display:inline-block;">
        ${d.email ? `<div>✉ <a href="mailto:${escHtml(d.email)}" style="color:#333;text-decoration:none;">${escHtml(d.email)}</a></div>` : ''}
        ${d.phone ? `<div>📱 ${escHtml(d.phone)}</div>` : ''}
        ${d.website ? `<div>🌐 <a href="${escHtml(d.website)}" style="color:#333;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a></div>` : ''}
      </div>
      ${buildSocialLinks(d)}
    </td>
  </tr>
</table>`;
  },

  bold: (d) => {
    const nameSize = d.fontSize + 6;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#fff;max-width:500px;">
  <tr>
    <td style="background:${d.primaryColor};border-radius:12px;padding:20px;">
      <div style="font-size:${nameSize}px;font-weight:800;color:#fff;">${escHtml(d.fullName)}</div>
      <div style="color:rgba(255,255,255,0.85);font-weight:500;margin-bottom:8px;">${[d.jobTitle, d.company].filter(Boolean).map(escHtml).join(' · ')}</div>
      <div style="border-top:1px solid rgba(255,255,255,0.3);padding-top:8px;margin-top:4px;">
        ${d.email ? `<div style="margin-bottom:2px;">✉ <a href="mailto:${escHtml(d.email)}" style="color:#fff;text-decoration:none;">${escHtml(d.email)}</a></div>` : ''}
        ${d.phone ? `<div style="margin-bottom:2px;">📱 ${escHtml(d.phone)}</div>` : ''}
        ${d.website ? `<div>🌐 <a href="${escHtml(d.website)}" style="color:#fff;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a></div>` : ''}
      </div>
    </td>
  </tr>
</table>`;
  },

  elegant: (d) => {
    const nameSize = d.fontSize + 4;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Georgia,serif;font-size:${d.fontSize}px;color:#333;max-width:480px;">
  <tr>${buildPhoto(d)}<td style="vertical-align:top;">
    <div style="font-size:${nameSize}px;font-weight:400;color:#111;letter-spacing:0.5px;font-style:italic;">${escHtml(d.fullName)}</div>
    ${d.jobTitle || d.company ? `<div style="color:${d.primaryColor};font-size:${d.fontSize - 1}px;margin-top:2px;">${[d.jobTitle, d.company].filter(Boolean).map(escHtml).join(' | ')}</div>` : ''}
    <div style="border-bottom:1px solid ${d.primaryColor};width:60px;margin:8px 0;"></div>
    <div style="font-family:Arial,sans-serif;font-size:${d.fontSize - 1}px;color:#555;">
      ${d.email ? `<div style="margin-bottom:2px;"><a href="mailto:${escHtml(d.email)}" style="color:#555;text-decoration:none;">${escHtml(d.email)}</a></div>` : ''}
      ${d.phone ? `<div style="margin-bottom:2px;">${escHtml(d.phone)}</div>` : ''}
      ${d.website ? `<div><a href="${escHtml(d.website)}" style="color:#555;text-decoration:none;">${escHtml(d.website.replace(/^https?:\/\//, ''))}</a></div>` : ''}
    </div>
    ${buildSocialLinks(d)}
  </td></tr>
</table>`;
  },

  startup: (d) => {
    const nameSize = d.fontSize + 4;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${d.fontFamily};font-size:${d.fontSize}px;color:#333;max-width:500px;">
  <tr>
    <td style="vertical-align:top;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:${nameSize}px;font-weight:700;color:#111;">${escHtml(d.fullName)}</span>
        <span style="background:${d.primaryColor};color:#fff;font-size:${d.fontSize - 3}px;padding:1px 6px;border-radius:4px;font-weight:600;">${escHtml(d.company || 'Hiring')}</span>
      </div>
      ${d.jobTitle ? `<div style="color:#666;margin-bottom:6px;">${escHtml(d.jobTitle)}</div>` : ''}
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        ${d.email ? `<a href="mailto:${escHtml(d.email)}" style="color:${d.primaryColor};text-decoration:none;font-weight:500;">${escHtml(d.email)}</a>` : ''}
        ${d.phone ? `<span style="color:#666;">${escHtml(d.phone)}</span>` : ''}
      </div>
      ${d.website ? `<div style="margin-top:4px;"><a href="${escHtml(d.website)}" target="_blank" rel="noopener" style="color:${d.primaryColor};text-decoration:none;">🚀 ${escHtml(d.website.replace(/^https?:\/\//, ''))}</a></div>` : ''}
      ${buildSocialLinks(d)}
    </td>
  </tr>
</table>`;
  },
};

export function generateSignature(data: SignatureData): string {
  const renderer = templates[data.templateId] || templates.classic;
  return renderer(data);
}
