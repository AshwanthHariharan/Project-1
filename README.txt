OM Sri Sakthidharan Astro Research & Training Center

Extract the complete archive and open index.html in a browser. Keep the images, fonts, center.js and responsive.css beside the HTML pages.

The Institute page prepares a course application for the applicant to review and send in Gmail. If Gmail does not open, the applicant can copy the reviewed text into an email. No applications are stored on the website. Opening a Gmail draft passes the entered details to Gmail in the compose URL. Sign in if prompted, then review and send.

Adding the official documents
1. Place research-paper.pdf and application-form.pdf beside index.html. Only use documents you intend to make available to visitors.
2. Open center.js with a text editor. Replace the centerFiles line at the top with the following line.

const centerFiles = { logo:'logo.webp', paper:'research-paper.pdf', application:'application-form.pdf' };

3. Save and reopen the Research and Institute pages to check the links. If adding just one document, leave the other entry as an empty pair of single quotes. A publicly readable HTTPS link can also be used in place of a PDF filename.
4. The research topic currently comes from the original Horoscope page. If the supplied paper covers another topic, update topic in center.js and researchBody in research.html for all three languages.

The uploaded logo and father's portrait are included as supplied. To update either one, replace logo.webp or father.webp with a new WebP image of the same name.
