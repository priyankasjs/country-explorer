# GitHub and Netlify instructions

## 1. Create the GitHub repository
1. Sign in to GitHub and choose **New repository**.
2. Name it `country-explorer-itec345`.
3. Choose Public if your lecturer needs to access it (or follow the lecturer's privacy instructions).
4. Do not initialise it with another README because this project already contains one.
5. Create the repository and copy its HTTPS URL.

## 2. Push the project
In the VS Code terminal, make sure you are in the folder containing `package.json`, then run these commands one at a time. Replace the URL with your own repository URL:

```bash
git init
git add .
git commit -m "Initial Country Explorer application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/country-explorer-itec345.git
git push -u origin main
```

If Git asks you to authenticate, complete GitHub's browser sign-in. Never paste passwords or access tokens into the project or a public repository.

## 3. Make meaningful follow-up commits
After a group of changes, run:

```bash
git status
git add .
git commit -m "Add country search and region filtering"
git push
```

Use a message that accurately describes the changes you made. Do not make a commit if there are no changes.

## 4. Deploy with Netlify
1. Sign in to Netlify.
2. Select **Add new site → Import an existing project**.
3. Connect GitHub and select your repository.
4. Set build command to `npm run build`.
5. Set publish directory to `dist/country-explorer/browser`.
6. Start deployment.
7. Open the generated public URL and test the home page, country details, favourites and contact form.

## 5. Enable Angular route fallback
Create `public/_redirects` with this single line:

```text
/*    /index.html   200
```

Commit and push this file, then wait for Netlify to redeploy. This makes direct navigation and refreshes on Angular routes fall back to the app entry point.

## 6. Submission details
Fill these in only after the steps are complete:
- GitHub repository: [paste your actual URL]
- Live application: [paste your actual Netlify URL]
- Build command: `npm run build`
- Publish directory: `dist/country-explorer/browser`
