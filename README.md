# ghost-reply 👻

creators are getting destroyed by the algorithm if they don't reply to comments in the first 60 minutes. but if you use standard AI auto-replies, your fans will immediately realize you're a robot and unsubscribe.

ghost-reply is a local CLI that takes a comment, reads your personal "tone profile", and drafts an authentic, human-sounding reply that actually sounds like you.

### why this exists
because engagement scaling shouldn't mean sacrificing your authenticity.

### how to use it
```bash
# install globally
npm install -g ghost-reply

# generate a reply
ghost-reply draft "i loved the editing in this video!" --tone "chill, appreciative, lowercase"
```

### features
- **zero boilerplate:** it strips out all the annoying "As an AI..." garbage.
- **tone-matching:** you tell it how you speak (e.g. "use slang, no caps") and it matches it perfectly.
- **draft mode:** it doesn't auto-post. it just generates the text so you can copy, tweak, and paste.

mit license. keep it real.
