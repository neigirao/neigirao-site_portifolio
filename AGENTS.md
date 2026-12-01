# Rendering rules

- Render CMS HTML through SafeHTML, with inline-only tags inside headings and headingBase matching the surrounding section; this prevents duplicate H1s and skipped heading levels without changing stored content.
- Keep the editable professional descriptor in site_settings and share it between the cover and About page; this keeps profile headings consistent without hardcoding CMS content.