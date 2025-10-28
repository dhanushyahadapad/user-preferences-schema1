

const mongoose = require('mongoose');

const UserPreferencesSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  preferences: {
    type: {
      theme: {
        type: String,
        enum: ['light', 'dark'],
        default: 'light'
      },
      language: {
        type: String,
        default: 'en'
      },
      notifications: {
        type: {
          email: {
            type: Boolean,
            default: true
          },
          sms: {
            type: Boolean,
            default: false
          }
        },
        default: {}
      }
    },
    required: true
  }
});

const UserPreferences = mongoose.model('UserPreferences', UserPreferencesSchema);

module.exports = UserPreferences;

