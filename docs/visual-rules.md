# Portfolio visual rules and checks

- Use the shared red-to-teal gradient for brand headings, filled primary actions, and large accent surfaces. Use neutral colors for body text and control surfaces. Reserve solid accents for small state indicators, focus rings, and functional labels.
- Define the gradient once in globals.css. Use the existing light and dark color tokens as its endpoints. Keep foreground colors legible across the entire gradient, including its midpoint.
- Size the hero wordmark to its content column. Leave space between the name and the helix. Preserve the original helix framing: 46 units on desktop, 36 on mobile, and the desktop scale and offset in HelixScene. Treat changes to the camera as visual design changes.
- Canvas drawing-buffer resolution and CSS size are separate. The background renderer can draw below device resolution, but its CSS box must fill the backdrop. Recheck the bottom edge after changing renderer sizing or pixel ratio.
- Keep wheel and touch scrolling native. Spring motion is decorative and bounded. Respect reduced-motion settings.

## Regression checks

1. Check the hero at 320, 390, 768 and desktop widths. Compare wordmark scroll width to its own width and check for horizontal page overflow.
2. Compare the backdrop and canvas CSS heights. Visually inspect the bottom edge for a hard seam.
3. Verify the gradient on the hero name, a primary action, and another section heading. Check contrast in light and dark themes before changing gradient colors.
4. At the top of the page check both ends of the rotating helix. Confirm the details panel still opens and scroll dismisses it.
5. Run the production build and diff check.
