/**
 * @jest-environment node
 */
import fs from 'fs'
import path from 'path'

const THEME = fs.readFileSync(
  path.resolve(__dirname, '..', 'dist/umami.css'),
  'utf8'
)

// Every declaration in a rule for `selector`, as one string, including the
// rules inside a media query.
const rule = (selector) =>
  THEME.split('}')
    .map((block) => block.split('{'))
    .filter((parts) => parts.length > 1)
    .filter((parts) => parts[parts.length - 2].split(',').includes(selector))
    .map((parts) => parts[parts.length - 1])
    .join(';')

describe('the theme', () => {
  test('clears --umami-top-offset above the sticky masthead', () => {
    expect(rule('.masthead-sticky')).toContain(
      'top:var(--umami-top-offset, 0px)'
    )
    expect(rule('html')).toContain(
      'scroll-padding-top:calc(var(--umami-top-offset, 0px) + 76px)'
    )
    expect(rule('.recipe-ingredients')).toContain(
      'top:calc(var(--umami-top-offset, 0px) + 16px)'
    )
  })

  test('keeps the masthead language links at tablet width, where the menu hides', () => {
    // The tablet query: the one that gives the masthead its 64px height.
    const tablet = THEME.split('@media')
      .find((block) =>
        /^[^{]*min-width: *768px[^{]*\{\.masthead\{min-height:64px/.test(block)
      )
      .split('}}')[0]
    expect(tablet).toContain('.masthead .masthead__menu{display:none')
    expect(tablet).not.toContain('masthead__lang')
  })

  test('styles the flag before a language’s label', () => {
    expect(rule('.lang-flag')).toContain('line-height:1')
    expect(rule('.lang-flag--image')).toContain('border-radius:2px')
    expect(rule('.masthead__lang a')).toContain('gap:.35rem')
    expect(rule('.drawer__lang-btn')).toContain('gap:.35rem')
  })

  test("sets the body in the theme's sans, over Bootstrap's own body font", () => {
    expect(rule('body')).toContain('font-family:"Archivo"')
  })

  test('takes the flush band padding from --umami-flush-band-padding', () => {
    expect(rule('.band.band--flush')).toContain(
      'padding-top:var(--umami-flush-band-padding, 0)'
    )
  })
})
