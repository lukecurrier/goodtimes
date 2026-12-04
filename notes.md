## TODO
- Account linking - email and google need to stay on same account. 
    - Could also just make an error for a same email account saying "log in w your original method"
- Validate album art for NSFW and duplicates
- Validate music does not match something already out there

## Reference 

### supabase commands
npx supabase gen types typescript --remote --schema public > src/types/database.types.ts
npx supabase migration list --remote
npx supabase migration repair <timestamp> --status applied --remote
npx supabase migration new <name-to-go-after-timestamp>

### Cache clear
rm -rf .next                                                          
npx tsc --noEmit

### Test cases
* User A cannot access User B's artists.
* User A cannot access User B's releases.
* A user cannot generate a signed URL for another user's audio.
* A failed upload doesn't mark a release as ready.
* A distribution retry doesn't create duplicate submissions.
* A user can log out and back in without losing their data.
* An artist can eventually support multiple memberships without changing its release relationships.