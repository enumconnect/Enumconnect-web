This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

From the repository root, enter the app folder and install dependencies before starting the development server:

```bash
cd enumconnect-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

If you are already inside `enumconnect-app`, skip the `cd` command. If the terminal reports that `next` is not recognized, the dependencies are missing or the previous installation did not finish; let `npm install` complete successfully before restarting the server. If port 3000 is busy, use the local URL printed by Next.js.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## API documentation

With the app running, open [Swagger UI](http://localhost:3000/api-docs). The [OpenAPI JSON](http://localhost:3000/api/openapi) can also be imported into Postman. Both use the same origin as the app, so they work on other development ports and deployed environments too.

Use **Try it out** on `POST /api/auth/login` with a test account first. Supabase sets session cookies, which the browser sends automatically on subsequent requests. The cookie name depends on your Supabase project; do not enter a bearer token or manually paste an HttpOnly cookie into Swagger's Authorize dialog. Researcher endpoints require an active researcher account. Recovery links must be opened in the same browser before testing a password reset. Supabase credentials and database migrations are still required for database-backed requests; the documentation itself can load without them.

The reference includes implemented authentication, account, researcher-profile, photo-upload, and email-callback handlers. UI screens with no implemented HTTP handler are not advertised as APIs. The profile-photo workflow is: request a signed URL, upload the bytes to Supabase, then attach the returned path through the profile PATCH endpoint.

When adding or changing a route, update `lib/api/openapi.ts`. Request schemas are generated from the existing Zod validators in input mode; descriptions document runtime checks such as valid state/LGA pairs and upload ownership. Keep response definitions in step with the handlers.

Run the route coverage and schema-reference check against a running app:

```powershell
npm run docs:check
# If the app uses a different port:
$env:API_DOCS_BASE_URL = "http://localhost:3001"
npm run docs:check
```

This check fails if an exported API route method is missing from the specification, an unimplemented method is documented, operation IDs are duplicated, or a schema reference is broken. Swagger's internal JavaScript asset under `/api-docs/` is excluded. Next.js's automatic HEAD/OPTIONS responses are not separately listed unless explicitly exported by a handler.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Nunito from Google Fonts.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
