How to use the Admin (Decap CMS):

1) Open /admin/ in your deployed site (e.g., https://preview-url/admin/).
2) Edit Bio, Exhibitions (Solo/Group + Rotator images), Publications, Press.
3) Changes commit to /data/*.json and /data/bio.md.

Setup for GitHub backend:
- In admin/config.yml set: repo: your-github-username/your-repo-name and branch (main).
- If using Netlify: enable Identity + Git Gateway (Decap docs). Otherwise set up GitHub OAuth app.

Local test before deploy:
- Keep 'local_backend: true' and run a local server with 'npx decap-server' (optional).

Data files are read by pages via /assets/cms.js; no HTML editing needed.