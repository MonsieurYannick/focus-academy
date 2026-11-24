// Les secrets (`wrangler secret put`, ou `.dev.vars` en local) ne figurent pas dans `wrangler.jsonc` :
// `wrangler types` ne les connaît que si `.dev.vars` existe. On les lit donc ici, sans dépendre des types générés.
export function secrets(env: Env) {
  const values = env as unknown as Record<string, string | undefined>
  return {
    adminSetupCode: values.ADMIN_SETUP_CODE ?? '',
    paystackKey: values.PAYSTACK_SECRET_KEY ?? '',
  }
}
