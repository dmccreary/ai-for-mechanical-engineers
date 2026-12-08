# Image Prompts for Gage the Beaver

I am about to ask you to generate seven different poses for a book mascot.
Please use a consistent drawing style for all seven images.

Paste one prompt at a time into your image generator (ChatGPT/DALL-E, Midjourney,
Stable Diffusion, or similar). Generate each at 1024x1024 pixels, save it with the
filename shown, and keep it in this folder. Every prompt is self-contained and
repeats the full character description from [`character-sheet.md`](character-sheet.md).
If you change the character, change the sheet first and then every prompt.

After saving all seven images, trim the extra transparent padding from each one
(run from the project root):

```bash
for f in neutral welcome thinking tip warning encouraging celebration; do
  python3 "$BK_HOME/skills/book-installer/scripts/trim-padding-from-image.py" docs/img/mascot/$f.png
done
```

Then tell Claude the images are in place, so the test page and the nav entry can be added.

## 1. Neutral (`neutral.png`)

```
Please generate a new pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage stands upright in a relaxed, neutral pose facing the viewer, with a calm,
friendly closed-mouth smile. Both paws rest naturally at their sides with no
specific gesture.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 2. Welcome (`welcome.png`)

```
Please generate a new welcome pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage is waving cheerfully with one paw, facing the viewer with a warm, welcoming
expression. The pose suggests "welcome" and "let's get started."

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 3. Thinking (`thinking.png`)

```
Please generate a new thinking pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage has one paw on their chin in a thoughtful pose, looking upward, with a small
glowing lightbulb above their hard hat. The pose suggests deep thinking and
discovery.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 4. Tip (`tip.png`)

```
Please generate a new tip pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage is pointing upward with one paw, as if sharing an important tip, with a
helpful and knowing expression. A small star or sparkle appears near the pointing
paw.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 5. Warning (`warning.png`)

```
Please generate a new friendly warning pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage holds up both paws in a gentle "stop" or "be careful" gesture. The expression
is concerned but caring. A small exclamation mark or caution triangle (symbol
only, no words) appears nearby.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 6. Encouraging (`encouraging.png`)

```
Please generate a new encouraging pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage gives a thumbs up with one paw and a reassuring, supportive smile. The pose
radiates confidence and "you can do it" energy.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```

## 7. Celebration (`celebration.png`)

```
Please generate a new celebration pose for Gage the Beaver.
A flat cartoon vector illustration of Gage the Beaver, a friendly pedagogical
mascot for a college mechanical engineering textbook about using AI. Gage is a
compact, portrait-shaped beaver with warm chestnut-brown fur (#8D5A2B), a cream
belly and muzzle (#F3E2C7), and a flat brown tail, wearing a safety-orange
(#F57C00) hard hat and a small indigo (#3949AB) work vest, with a pair of silver
digital calipers clipped to the vest. Gage has a friendly, curious face with one
slightly raised eyebrow. Gage has no gender; do not make the character look
specifically male or female.
Style: flat cartoon vector, clean dark-brown outlines, transparent background with
alpha channel, suitable for embedding in educational content. No text in image.

Gage is jumping with both paws raised in celebration, with a joyful and proud
expression. Small gold and white confetti and stars appear around the character.

Please generate a new RGBA PNG image now with a fully transparent alpha-channel
background. The background MUST be fully transparent with an alpha channel.
DO NOT use a white, black, or checkered background.
```
