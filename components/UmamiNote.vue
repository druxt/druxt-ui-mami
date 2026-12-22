<template>
  <!-- Two thirds prose, one third sample, and the sample stands as tall as
       the card so the row reads as one piece. The split follows the note's
       own width (a container query), so a note in a narrow column stacks. -->
  <div class="druxt-note" :class="{ 'druxt-note--code': code }">
    <div class="druxt-note__prose">
      <span class="druxt-note__kicker">{{ kicker }}</span>
      <h3 v-if="title" class="druxt-note__title">{{ title }}</h3>
      <p class="druxt-note__body"><slot /></p>
      <code v-if="file" class="druxt-note__file d-block mt-2">{{ file }}</code>
      <nuxt-link
        v-if="to"
        class="druxt-note__link d-inline-block mt-2"
        :to="to"
      >
        {{ cta }} →
      </nuxt-link>
      <a
        v-else-if="href"
        class="druxt-note__link d-inline-block mt-2"
        :href="href"
        rel="noopener"
        target="_blank"
      >
        {{ cta }} →
      </a>
    </div>

    <div v-if="code" class="druxt-note__sample d-flex">
      <!-- One child, so the block can centre the sample without laying its
           spans out one per line. Nothing else goes inside the <pre>, where
           whitespace is kept and would stop the page hydrating. -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <pre class="druxt-code druxt-code--fill mb-0"><code v-html="code" /></pre>
    </div>
  </div>
</template>

<script>
/**
 * An aside on how the page is made, between content sections: a kicker, a
 * title, the body in the default slot, a link, and a code sample beside it.
 * The theme draws it in the promo blue, the one place that colour appears in
 * the editorial flow. The class names are the theme's.
 */
export default {
  props: {
    kicker: { type: String, default: 'How this page works' },
    title: { type: String, default: '' },
    /** A file path to name under the body. */
    file: { type: String, default: '' },
    /** The sample, as trusted HTML with `.t`, `.a` and `.v` spans for tags, attributes and values. */
    code: { type: String, default: '' },
    cta: { type: String, default: 'Read the guide' },
    /** The link: `to` for a route in the site, `href` for anywhere else. */
    to: { type: [String, Object], default: '' },
    href: { type: String, default: '' },
  },
}
</script>
