# Firestore Security Rules Setup

You're seeing the error "Missing or insufficient permissions" because Firestore security rules haven't been configured yet. You need to set up security rules in your Firebase Console.

## Quick Fix (Development Only)

For development/testing, you can temporarily use permissive rules. **DO NOT use these in production!**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **briftfitness**
3. Navigate to **Firestore Database** > **Rules** tab
4. Replace the default rules with this (for development only):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

5. Click **Publish**

This allows any authenticated user to read/write any document. This is fine for development but NOT secure for production.

## Production Rules (Recommended)

For production, use the rules in `firestore.rules` which includes:

- **Users collection**: Users can read any user profile, but only update/delete their own
- **Organizations collection**: All authenticated users can read organizations, but only creators can update/delete

To deploy the production rules:

1. Use Firebase CLI:
```bash
# Install Firebase CLI if you haven't
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase (if not already done)
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

Or manually copy the rules from `firestore.rules` file and paste them in Firebase Console under Firestore Database > Rules tab.

## What the Rules Do

- **Users can read all profiles** (so agents can see other agents in their organization)
- **Users can only update their own profile**
- **Organizations are readable by all authenticated users** (so agents can see available organizations)
- **Only organization creators can modify organizations**

This ensures proper security while allowing the app to function correctly.

