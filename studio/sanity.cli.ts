import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "hzhn3tvp",
    dataset: "production",
  },
  // Deploys to https://kd-delights.sanity.studio (no prompt).
  studioHost: "kd-delights",
  deployment: {
    // From the first `sanity deploy`; lets later deploys run without prompts.
    appId: "sfl0pu08wfxfce7aqdrcwfcx",
  },
});
