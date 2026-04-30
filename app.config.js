import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    apiHost: process.env.API_HOST ?? undefined,
  },
});
