t('<code>', args?: Record<string, any>) function that will translate the language code and can put the variable name into
E.g: t('credential.error.invalid', { name: 'Test', code: 'A001'})
Question for this:
1. When locale is null, which locale that we should fallback?
   Local en will be the fallback
2. When <code> doesn't exists, we raise error or we use the default message ("invalid something")?
   Lean to be raise error instead of default message
3. When passing arguments, but template error doesn't need these arguments?
   Just show the error string normally
4. When we don't passing any arguments, but template error need these?
   Just show the error string with template argument. E.g: {{name}}, {{code}}
5. Where is the place that set the locale?
   It will follow by user settings, default user settings will be en locale
6. When the locale is in the user database, we can have the issue that locale can be override in the other user's request
   AsyncLocalStorage that can be help in this case.