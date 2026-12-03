## TODO
Account linking - email and google need to stay on same account. 
- Could also just make an error for a same email account saying "log in w your original method"


### supabase commands
- npx supabase gen types typescript --remote --schema public > src/types/database.types.ts
- npx supabase migration list --remote
- npx supabase migration repair <timestamp> --status applied --remote
- npx supabase migration new <name-to-go-after-timestamp>

### Cache clear
rm -rf .next                                                          
npx tsc --noEmit