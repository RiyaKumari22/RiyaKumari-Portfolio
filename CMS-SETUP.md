# Riya Portfolio — CMS Setup

This project now uses Decap CMS so portfolio content can be edited from `/admin` without opening VS Code.

## 1. Confirm the GitHub repository

Open `admin/config.yml` and make sure this line exactly matches your GitHub repository:

`repo: YOUR_GITHUB_USERNAME/YOUR_REPOSITORY`

The prepared file currently uses `RiyaKumari22/RiyaKumari-main` as the repository name. Change it if your actual repository has a different name.

## 2. Create a GitHub OAuth App

In GitHub: Settings → Developer settings → OAuth Apps → New OAuth App.

Use:

- Homepage URL: `https://riya-kumari.vercel.app`
- Authorization callback URL: `https://riya-kumari.vercel.app/api/callback`

Save the Client ID and generate a Client Secret.

## 3. Add Vercel environment variables

In your Vercel project: Settings → Environment Variables.

Add:

- `OAUTH_CLIENT_ID` = your GitHub OAuth Client ID
- `OAUTH_CLIENT_SECRET` = your GitHub OAuth Client Secret
- `COMPLETE_URL` = `https://riya-kumari.vercel.app/api/callback`
- `ORIGIN` = `https://riya-kumari.vercel.app`

Do not put the Client Secret into GitHub or this project.

## 4. Push the project to GitHub

Commit and push the prepared files. Vercel should redeploy automatically.

## 5. Open the CMS

Visit:

`https://riya-kumari.vercel.app/admin/`

Click **Login with GitHub**. Your GitHub account needs write access to the repository because Decap's GitHub backend commits CMS changes to the repository.

## 6. Editing workflow

From the CMS you can edit:

- Home & About
- Work Experience
- Projects
- Technical Skills
- Contact
- Theme Settings

When you click Publish, Decap commits the updated JSON content to GitHub. Vercel detects the GitHub commit and deploys the updated website.

## Important

The CMS manages content and the theme variables exposed in `theme.json`. Major layout changes—such as redesigning the navbar, adding new page types, or changing the structure of the React components—still require code changes.


## Important for Create React App + Vercel
The Decap CMS files are located in `public/admin/` so Create React App copies them into the production build. The CMS is available at `/admin/` after deployment.

Before deploying, update `public/admin/config.yml` so `backend.repo` exactly matches your new GitHub repository (`USERNAME/REPOSITORY`).
