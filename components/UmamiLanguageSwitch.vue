<template>
  <!-- The masthead's links, or the drawer's buttons. -->
  <component
    :is="drawer ? 'div' : 'nav'"
    :aria-label="drawer ? null : label"
    :class="drawer ? 'drawer__lang' : 'masthead__lang'"
  >
    <nuxt-link
      v-for="language in languages"
      :key="language.code"
      :aria-current="language.active ? 'true' : null"
      :class="[
        { 'drawer__lang-btn': drawer },
        { 'is-active': language.active },
      ]"
      :data-region="language.flag ? language.flag.region : null"
      :hreflang="language.code"
      :lang="language.code"
      :to="language.to"
      @click.native="$emit('navigate', language)"
    >
      <img
        v-if="flagImage(language.flag)"
        alt=""
        class="lang-flag lang-flag--image"
        height="12"
        :src="flagImage(language.flag)"
        width="18"
      />
      <span
        v-else-if="language.flag && language.flag.emoji"
        aria-hidden="true"
        class="lang-flag"
        >{{ language.flag.emoji }}</span
      >
      {{ language.label || language.code.toUpperCase() }}
    </nuxt-link>
  </component>
</template>

<script>
import AR from '../flags/AR.svg'
import AU from '../flags/AU.svg'
import CA from '../flags/CA.svg'
import CL from '../flags/CL.svg'
import CO from '../flags/CO.svg'
import ES from '../flags/ES.svg'
import GB from '../flags/GB.svg'
import IE from '../flags/IE.svg'
import MX from '../flags/MX.svg'
import NZ from '../flags/NZ.svg'
import PE from '../flags/PE.svg'
import US from '../flags/US.svg'

/** The flags drawn as images, by country. */
const FLAGS = { AR, AU, CA, CL, CO, ES, GB, IE, MX, NZ, PE, US }

/**
 * A link to each language's version of the page. Each language is
 * `{ code, to, active, label, flag }`; the label defaults to the code in
 * capitals. Emits `navigate` with the language when a link is followed.
 *
 * `flag` is optional: `{ region, emoji, svg }`, where `region` is the
 * country's ISO 3166-1 alpha-2 code. The emoji shows before the label, or,
 * with `svg`, the country's flag as an image, for a browser whose font draws
 * a flag emoji as two letters, as Windows does. The package includes images for AR,
 * AU, CA, CL, CO, ES, GB, IE, MX, NZ, PE and US; any other country keeps the
 * emoji.
 * Which flag stands beside a language is the site's to decide.
 */
export default {
  props: {
    /** The languages, in order. */
    languages: { type: Array, default: () => [] },

    /** The list's accessible name, in the masthead. */
    label: { type: String, default: 'Language' },

    /** `masthead` for the masthead's links, `drawer` for the drawer's buttons. */
    variant: { type: String, default: 'masthead' },
  },

  computed: {
    drawer: ({ variant }) => variant === 'drawer',
  },

  methods: {
    /** The URL of a flag's image, when it asks for one and the package has it. */
    flagImage(flag) {
      return (flag && flag.svg && FLAGS[flag.region]) || null
    },
  },
}
</script>
