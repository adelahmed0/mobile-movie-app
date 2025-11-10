# EAS Build Setup Guide

## Environment Variables Required

This app requires the following environment variables to work properly:

### Required (for Movie API):

- `EXPO_PUBLIC_MOVIE_API_KEY` - Your TheMovieDB API key
  - Get it from: https://www.themoviedb.org/settings/api

### Optional (for Appwrite features):

- `EXPO_PUBLIC_APPWRITE_ENDPOINT` - Your Appwrite endpoint URL
- `EXPO_PUBLIC_APPWRITE_PROJECT_ID` - Your Appwrite project ID
- `EXPO_PUBLIC_APPWRITE_DATABASE_ID` - Your Appwrite database ID

## Setting Environment Variables for EAS Build

### Option 1: Using EAS CLI (Recommended)

Run these commands to set environment variables:

```bash
# Set Movie API Key (REQUIRED)
eas secret:create --scope project --name EXPO_PUBLIC_MOVIE_API_KEY --value "your-api-key-here" --type string

# Set Appwrite variables (Optional)
eas secret:create --scope project --name EXPO_PUBLIC_APPWRITE_ENDPOINT --value "https://your-appwrite-endpoint.com" --type string
eas secret:create --scope project --name EXPO_PUBLIC_APPWRITE_PROJECT_ID --value "your-project-id" --type string
eas secret:create --scope project --name EXPO_PUBLIC_APPWRITE_DATABASE_ID --value "your-database-id" --type string
```

### Option 2: Using EAS Dashboard

1. Go to https://expo.dev
2. Select your project
3. Go to "Secrets" section
4. Add each environment variable as a secret

### Option 3: Using .env file (for local development only)

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_MOVIE_API_KEY=your-api-key-here
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://your-appwrite-endpoint.com
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your-project-id
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your-database-id
```

**Note:** The `.env` file is only for local development. For EAS builds, you MUST use EAS secrets (Option 1 or 2).

## Building the App

After setting up environment variables, build the app:

```bash
eas build --platform android --profile preview
```

## Troubleshooting

### App crashes on startup

1. Make sure `EXPO_PUBLIC_MOVIE_API_KEY` is set in EAS secrets
2. Check EAS build logs for errors
3. Verify your API key is valid

### Appwrite features not working

1. Make sure all Appwrite environment variables are set
2. Check that your Appwrite instance is accessible
3. Verify database and table IDs are correct

### Check environment variables in build

You can verify environment variables are set correctly by checking the EAS build logs or adding temporary console.log statements in your code.
