# Wear What You Own

**A textile waste initiative by Anusha**

I built a digital wardrobe to help people find something to wear in the clothes they already own, before they spend money on something new.

[View the portfolio case study](https://anusha-git-projects.github.io/anushaportfolio/portfolio/wear-what-you-own/) · [Open the live sample wardrobe](https://wear-what-you-own.vercel.app/demo)

<img src="assets/project-cover.webp" width="900" alt="Monochrome textile waste mountain used in the Wear What You Own welcome screen">

## Why I built it

I started with a question from my own wardrobe. What if getting dressed for a concert, dinner or a workday started with seeing what I already had? I digitised my clothes and used that collection to test the flow from a garment photo to an outfit I would actually wear.

UNEP estimates that 92 million tonnes of textile waste are generated worldwide each year. Wear What You Own focuses on an earlier decision in that cycle. It makes it easier to rewear a garment, try a new combination or pass an underused piece to someone else. [UN Environment Programme, 2025](https://www.unep.org/en/events/un-day/international-day-of-zero-waste-2025)

## Inside the app

### See what you already own

The digital closet turns garment photos into a browsable collection. Topwear, bottomwear, dresses and jumpsuits are grouped so it is easy to find an underused piece before shopping. Reuse starts with knowing what is available.

<img src="assets/closet.webp" width="260" alt="Public sample closet showing the topwear, bottomwear and dresses grids.">

### Build and keep a look

Swipe through garments, lock a piece you want to keep and compare combinations. Save the outfit so it appears in Avatar. The outfit canvas also lets you arrange individual pieces into a flat lay. One garment can work in several outfits for different occasions.

<img src="assets/builder.webp" width="260" alt="Builder showing the black camp shirt and cream midi skirt arranged together and saved.">

### Try on a saved outfit

Choose a saved look in Avatar, then compare the original full-body photo with a generated image of the outfit. The current implementation is a 2D, photo-based preview. It can help you judge colour and silhouette, while size and physical fit still need a real try-on. New hosted renders require an image-enabled provider. Saved results can be reopened without another generation.

<img src="assets/avatar-original.webp" width="260" alt="Avatar in Original view using a generated sample portrait in a charcoal dress."> <img src="assets/avatar-result.webp" width="260" alt="The same sample person shown in the app wearing a dark camp shirt and cream midi skirt.">

### Ask Jeanie to style one piece

Pick a garment or describe the one you want to wear. Jeanie looks for a few complementary pieces in your own wardrobe. A connected vision provider also lets it analyse a garment-only photo. A skirt you rarely wear can become the starting point for tomorrow’s outfit.

<img src="assets/jeanie-pairing.webp" width="260" alt="Jeanie conversation about styling a cream midi skirt with garments already in the sample closet.">

### Dress for an occasion

Ask for something to wear to a night concert. Jeanie gives distinct combinations from available clothes and links to styling inspiration. The sample uses a black camp shirt and cream midi skirt as available alternatives to the reference look. The screenshots follow that pairing from Jeanie to Builder and Avatar. If you ask to shop, Jeanie can look outside your closet using your preferred size and budget. Try an outfit you own before deciding an occasion calls for a purchase.

<img src="assets/jeanie-concert.webp" width="260" alt="Jeanie replying to a night-concert prompt with different outfit suggestions from the existing wardrobe.">

### Learn with the Fashion Feed

The reading list links to fashion and restyling articles on their original Substack pages. The forum lets people share a restyling question or ask for advice from other members. An idea for styling or caring for a garment can give it a reason to stay in use.

<img src="assets/fashion-feed.webp" width="260" alt="Fashion Feed with the community post box and the Substack reading list below.">

### Pass on what you no longer wear

Members can list a piece with a photo, condition, size and optional price. A buyer can message the owner privately to ask about availability or measurements. Resale gives clothes a route to another wardrobe and gives buyers a secondhand option.

<img src="assets/resale.webp" width="260" alt="Sample secondhand listing for olive linen trousers with an optional price and a private inquiry form.">

The walkthrough uses app screenshots with sample garments and sample community posts. I generated the Avatar comparison from a fictional portrait and loaded it into the app’s local cache for the walkthrough.

<details>
<summary>How the sample visual was generated</summary>

Built-in image generation prompt for the Avatar sample. Create a photorealistic two-panel comparison of the same fictional adult in the same pose and warm ivory studio light. Show a charcoal knee-length dress in the first panel and a black camp-collar shirt with olive tailored trousers in the second. A second built-in edit replaces the right-panel trousers with the sample cream A-line midi skirt and preserves the pose, shirt, shoes and left image. Keep the full body, facial appearance, shoes and camera framing consistent. Leave the panels free of text, brands and interface elements.

</details>

## How I would measure impact

This is a working prototype. The walkthrough shows the product flow. A user study would be needed to quantify savings or textile waste avoided.

- **Cost**. Track planned purchases skipped or delayed after a closet suggestion. Record the item, intended price and whether the person later bought it. Report confirmed outcomes separately from intentions.
- **Garment use**. Track repeat wears, pieces brought back into use and confirmed secondhand handovers. Compare these with a short baseline period before using the app.

## Skills and tools

- **Sustainability research**. Connected the textile-waste problem to decisions I could design for and measure, such as rewearing a garment or skipping a planned purchase.
- **Product and interaction design**. Prototyped a phone-first closet, swipeable outfit builder and an occasion-based chat. Used my wardrobe to refine the garment categories and the path between screens.
- **Web development and privacy**. Built the application with Next.js and TypeScript. Used Supabase Auth, PostgreSQL and private Storage with row-level access rules. Used GitHub for version control and Vercel for deployment.
- **Image and AI workflows**. Used Sharp for wardrobe photo processing. Connected OpenAI and Gemini for image editing and added Claude as a styling option. Added an explicit generate action, original-photo comparison and a cache to reuse prior try-ons.
