/*
 * `*.svg?url` imports resolve to an asset URL string (see the webpack
 * rule in next.config.js); plain `*.svg` imports stay SVGR components.
 * Used for the whc-theme chrome logoSrc props.
 */
declare module '*.svg?url' {
  const src: string
  export default src
}
