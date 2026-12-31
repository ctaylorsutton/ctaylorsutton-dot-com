import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"

// Footer copyright line. The year updates each time the site is built.
componentRegistry.setOptionOverrides("@quartz-community/footer", {
  message: `© ${new Date().getFullYear()} C. Taylor Sutton`,
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
