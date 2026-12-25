# Pavithra portfolio

Run: `npm install`, then `npm run dev` (http://localhost:3000).
Check before pushing: `npm run lint && npm run typecheck && npm run build`

## Add yourself
- public/resume.pdf
- public/projects/: campus-genius.png, career-copilot.png, cybershield.png, wec-noticeboard.png
- data/portfolio.ts: email

## Deploy
1. Create GitHub repo `pavithra-portfolio` and push this folder.
2. vercel.com > Add New > Project > import the repo.
3. resend.com > sign up > API Keys > Create API Key.
4. Vercel > Project > Settings > Environment Variables:
   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, NEXT_PUBLIC_SITE_URL (your live address).
   For testing, FROM can be onboarding@resend.dev; TO must then be your Resend account email.
5. Deploy (redeploy after changing variables). Enable Analytics in the project's Analytics tab.
6. Test on phone and laptop, including the contact form.
7. Add the link to LinkedIn, GitHub profile, resume and Naukri.

## How the contact form works
The form posts to /api/contact on your site. That server route calls Resend, which emails CONTACT_TO_EMAIL; "Reply" goes to the visitor.
Free plan: 3,000 emails a month, 100 a day. Without your own verified domain, use CONTACT_FROM_EMAIL=onboarding@resend.dev,
and CONTACT_TO_EMAIL must be the same email as your Resend account. No custom domain is needed for this.
