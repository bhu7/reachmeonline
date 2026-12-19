# Bisen Wedding Management

मराठी मोबाइल PWA. 104 सामानाच्या नोंदी, टिक मार्क, विभाग, शोध, खरेदी सुरू/बाकी/पूर्ण, दर व खर्च, PDF प्रिंट, WhatsApp बाकी यादी, Add/Edit/Delete.

## GitHub Pages
1. Create repository named `bisenweddingmanagment` OR add a folder with that name in the existing repository that serves reachmeonline.co.in.
2. Upload **all contents** of this ZIP (not an additional nested folder if publishing a separate repository). Settings → Pages → Deploy from a branch → main → root. If the existing custom-domain site publishes this folder, target URL is https://reachmeonline.co.in/bisenweddingmanagment/ .
3. Open the served HTTPS URL. No custom-domain DNS change is necessary for a folder on an already working Pages site.
4. With empty config, local DEMO mode works immediately; it is not shared and should not be used as the real purchase record.

## Shared database (Supabase)
1. Make a NEW dedicated Supabase project, separate from MyClinx and other apps.
2. SQL Editor → New query → paste all of `supabase-setup.sql` → Run ONCE. It creates the 104 items and restrictive RLS.
3. Authentication → user signups/settings: disable public new-user signups. In Authentication → Users, create each family member with their own email and strong password, mark confirmed (or follow verification). Copy their User UID.
4. For EACH family member, run in SQL Editor (replace example UUID with actual user UID):
   ```sql
   insert into public.wedding_members (user_id)
   values ('00000000-0000-0000-0000-000000000000')
   on conflict do nothing;
   ```
   To revoke access, delete that user's membership row.
5. Project Connect or Settings → API keys: copy Project URL and ONLY the publishable key (or legacy anon key). NEVER paste service_role, secret key, database password or user passwords into GitHub.
6. Edit config.js:
   ```js
   window.WEDDING_CONFIG = {
      url: "https://YOUR-PROJECT.supabase.co",
      key: "YOUR-PUBLISHABLE-KEY"
   };
   ```
7. Commit the change to GitHub. Each family member opens the same URL and logs in. Updates poll every 5 seconds while visible. Check with two mobile browsers before relying on the app.
8. Install from Chrome's menu (Add to Home screen/Install app) or Safari Share → Add to Home Screen.

All authorized members can edit/delete, as requested for collaborative shopping. No anonymous reads or writes. Version checks avoid silent overwrites of simultaneous edits. No offline cloud writes; connection is required to save. Use a dedicated project. The previous local demo changes are NOT uploaded automatically. The list itself is not secret in public GitHub source (only the initial items); live values and login are protected by database policies. If initial list privacy matters, use private hosting or delete seed.js demo data after deployment.

## Data notes
Items are transcribed from supplied two handwritten photos; ambiguous handwriting marked **तपासा**. Names/quantities should be checked with the cook before purchasing. No rates have been assumed. Rate is for the displayed unit; if price is per kg but unit is grams, divide price by 1000 or change unit/quantity to kg. Total is quantity × per-unit rate, not a confirmed payment.

## Maintenance
Supabase SQL Editor can export wedding_items as CSV; periodically do this as a backup. No automatic backups are configured by this ZIP. GitHub is static hosting; cloud sync will not work until Supabase is configured. For static preview use a local HTTP server, e.g. python -m http.server 8000.
