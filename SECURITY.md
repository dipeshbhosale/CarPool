# Carpool App - Security Best Practices

## Firebase Credentials

Your Firebase service account file (`carpool-89118-firebase-adminsdk-fbsvc-5698590ce2.json`) is now protected:

1. ✅ Added to `.gitignore` - won't be committed to Git
2. ✅ Can be loaded via environment variable
3. ✅ Backend uses `.env` file for configuration

## Important Security Notes

**Never commit these files to Git:**
- `*firebase*adminsdk*.json`
- `serviceAccountKey.json`
- `.env` files

**For Production:**
1. Store credentials as environment variables on your server
2. Use secret management services (AWS Secrets Manager, Google Secret Manager)
3. Never hardcode paths or credentials in code

**Current Setup:**
- Local development: Uses the JSON file directly
- Can switch to environment variable: Set `FIREBASE_SERVICE_ACCOUNT_PATH` in `.env`
