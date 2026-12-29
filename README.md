# Lumeth Innovation website

A static site. Every file sits in the root folder and there is nothing to build.

## Put it online

1. Unzip the download. In your GitHub repository choose **Add file > Upload files** and drag in every file from this folder (the files, not the folder itself). Commit.
2. Check that `.assetsignore` arrived. Files that start with a dot are often hidden on a Mac or PC. If it is missing, choose **Add file > Create new file**, name it `.assetsignore` and paste in:

   ```
   .git
   .gitignore
   .wrangler
   node_modules
   README.md
   wrangler.jsonc
   ```

3. In Cloudflare, create an application from that GitHub repository.
   - **Workers:** name it `lumeth-innovation`, leave the build command empty and use `npx wrangler deploy` as the deploy command. If you use another name, change `name` in `wrangler.jsonc` to match.
   - **Pages:** choose no framework, leave the build command empty and set the output directory to `/`.
4. Test the site on the free Cloudflare address, then connect `www.lumeth.com.au` under the project's custom domains.

## Edit it

- **Products and prices:** the list at the top of `script.js`. It feeds every product card, pop-up, cart and search result. The hero, page descriptions and package prices are in the HTML files.
- **Real screenshots:** upload an image to the root folder and put its file name in that product's `image: ""`.
- **Card payments:** create a Stripe Payment Link and paste it into that product's `stripeLink: ""`. A "Pay by card with Stripe" button appears in its order form.
- **Colours and fonts:** the top of `style.css`.
- **Header, footer and pop-ups:** these are repeated in each HTML file, so change them in all of them.

## Forms

All forms post to Web3Forms with your access key. Messages go to the inbox registered for that key. The key is meant to be visible in the page source.
