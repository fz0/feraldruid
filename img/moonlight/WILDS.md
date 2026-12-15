# 月影、烈焰与霜雪

三张卧姿图均以 `legion-v2.webp` 为唯一编辑输入，使用内置 `image_gen` 分别重绘。原图和输出均为 1536 × 1024。生成的 PNG 用 libwebp 转换为 WebP，三张插画质量为 91，题字为 94。题字用亮度遮罩提取笔画。

以下三次编辑共用同一段提示开头，再各自追加对应段落。题字使用独立提示。

## 卧姿和背景

```text
Use case: precise-object-edit for a set of perfectly matching fantasy website illustrations. The supplied image is the EXACT scene and pose master. Preserve this full image pixel-for-pixel except the fur and appearance of the cat itself. Only reskin the resting cat. It MUST remain in the same exact pose and at this exact small full-body size, face angled toward the left, lying down on the right-hand mossy ledge with head held low between shoulders, forepaws draped over the moss, hip to left, tail looping down the cliff. Keep the visible eye at 74% x 54%, nose at 68% x 59%, both front paws at y72%, hip at x52%, tip of tail x46% y84%. Keep the original elegant painterly rendering, same precise anatomy, two ivory saber fangs, long ears and proportions. Keep the cool blue, dark forest, tiny crescent moon, trees and clouds, moss, flowers, carvings, stone platform, the entire background, overall lighting, empty dark negative space on the left, and framing EXACTLY as in the input. This is for a fade-out transition, the background must stay aligned and identical. No new objects outside cat, no text. No zoom, no portrait, no camera change. Output landscape 1536 x 1024 pixels, 3:2.
```

## `moon-rest.webp`

```text
The new appearance is a mystical moonshadow panther, luxurious almost black midnight-blue fur with a striking windswept silky dark mane, luminous turquoise feline eye, a small elegant golden crescent centered on the forehead, a few slender elegant glowing turquoise curves tracing the cheek and shoulder, muted gold decorative trim on a swept-back ear with a tiny dangling feather. A subtle rim of moonlight defines the strong dark silhouette. Replace the current bright spectral cyan body and bright spectral tail with deep dark fur and restrained fine curving markings. The silhouette, posture, lighting and environment must remain unchanged.
```

## `ember-rest.webp`

```text
The new appearance is a majestic blazing fire druid cat. Change just the animal from blue and cyan into charcoal black fur with luminous curling red-orange and gold lava markings, amber molten-gold eye, a small gold crescent on its forehead, fiery orange streaks in its mane, and a few small tongues of flame along the fur and tail following exactly the shape of the original turquoise wisps. Subtle amber light on its paws and just below the cat. Rich glowing controlled ember effects confined to the existing cat silhouette. Retain all the COOL BLUE NIGHT forest, night sky, woods and original light on the rest of the ledge exactly as they are, so the flame-colored cat stands out. The silhouette, posture and environment must stay unchanged.
```

## `frost-rest.webp`

```text
The new appearance is an elegant frostmane snow leopard druid. Change just the animal from blue and cyan into pearly silver-white fur with distinctive graphite snow leopard rosettes over the body and long tail, luminous violet feline eye, windswept white crest and cheek tufts tipped in pale lavender, a few very subtle glowing lilac magical markings on its cheeks, and a small gold crescent on its forehead. Keep the long swept pointed ears, powerful panther body and two ivory saber fangs exactly at their current size and position. Silvery blue shadows in fur illuminated by the crescent moon. No snow or frost on the surroundings. Keep the entire original blue forest and ledge, posture and environment unchanged.
```

## `calligraphy.webp`

```text
Use case: logo-brand. Design a custom Chinese fantasy film title in expressive hand-painted calligraphy. A pure black background. Only five Chinese characters in white ink: "野性德鲁伊". Spell EXACTLY 野 性 德 鲁 伊, with simplified 鲁 and all five characters in one horizontal line, left to right. No other writing. Wide 3:1 landscape image. The white Chinese calligraphy stretches across almost the whole image with clear slim black margins around it. Masterful bold Chinese running brush calligraphy, dynamic, confident, thick and thin strokes, slightly rising diagonal energy. Legible, beautifully balanced and compact, a little wild rough dry-brush texture, expressive sweeping extended strokes especially on the first and final characters, slightly varying character sizes. Epic Chinese fantasy video game title logotype. Pure solid white ink on pure flat solid black background. No splashes beyond lettering, no red seal, no emblem, no frames, no subtitle, no illustration, no English, no shadows, no lighting effects, no gradients, no decoration.
```
