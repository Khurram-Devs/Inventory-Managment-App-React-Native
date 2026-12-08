# Inventory Management App

A React Native inventory management application for tracking stock items, managing low-stock items, and adding/editing inventory entries.

## Overview

This application provides a complete inventory management system built with React Native (0.78.0) and React (19.0.0). It features a dashboard-style interface with three view modes:

- **All Items** - View complete inventory list
- **Low Stock** - Filter items with stock below 20
- **Manage Stock** - Add, edit, and delete inventory items

The app uses a component-based architecture with separation of concerns between the main dashboard, item display, and stock management forms.

## Project Structure

```
inventory-management-app/
├── App.jsx                                          # Root component
├── package.json                                     # Dependencies and scripts
├── babel.config.js                                  # Babel configuration
├── tsconfig.json                                    # TypeScript configuration
├── .eslintrc.js                                     # ESLint configuration
├── .prettierrc.js                                   # Prettier configuration
├── jest.config.js                                   # Jest test configuration
├── metro.config.js                                  # Metro bundler configuration
├── app.json                                         # Expo/App registry config
├── __tests__/                                       # Test directory
│   └── App.test.tsx                               # Unit tests
├── src/
│   ├── screens/
│   │   ├── HomeScreen.jsx                          # Main dashboard with tab navigation
│   │   ├── AllItems.jsx                            # Displays all items list
│   │   └── ManageStock.jsx                         # Add/edit stock items form
│   └── screens/Components/
│       └── ItemDisplayComponent.jsx                # FlatList item renderer with edit/delete
├── android/                                         # Android native platform
└── ios/                                             # iOS native platform
```

## Technologies

- **React Native**: 0.78.0
- **React**: 19.0.0
- **TypeScript**: 5.0.4 (config via @react-native/typescript-config)
- **Babel**: ^7.25.2 with @react-native/babel-preset
- **ESLint**: ^8.19.0 with @react-native/eslint-config
- **Jest**: ^29.6.3 for unit testing
- **Prettier**: 2.8.8 for code formatting

## Installation & Setup

### Prerequisites

- Node.js >= 18
- npm or yarn
- Android Studio (for Android development) or Xcode (for iOS development)
- CocoaPods (for iOS)

### 1. Install Dependencies

```sh
npm install
# or
yarn install
```

### 2. Start the Metro Development Server

```sh
npm start
# or
yarn start
```

This command starts the Metro bundler which serves your JavaScript code to the app.

### 3. Run on Android

```sh
npm run android
# or
yarn android
```

Requires Android Studio installed and an emulator running or a connected device.

### 4. Run on iOS

```sh
npm run ios
# or
yarn ios
```

Requires CocoaPods dependencies installed:

```sh
bundle install
yarn pod install  # or npx pod install
```

Then run:

```sh
npm run ios
```

## Usage

### Dashboard Navigation

The home screen features a tabbed interface controlled by the view state:

| Tab              | View   | Description                             |
| ---------------- | ------ | --------------------------------------- |
| **All Items**    | view=0 | Displays complete inventory list        |
| **Low Stock**    | view=1 | Filters and shows items with stock < 20 |
| **Manage Stock** | view=2 | Add, edit, or delete inventory items    |

### Managing Items

#### Adding a New Item

1. Navigate to the **Manage Stock** tab
2. Enter the item name, stock amount, and unit (e.g., "kg", "dozen")
3. Press "ADD ITEM"
4. The new item appears in the inventory list

#### Editing an Existing Item

1. Navigate to the **Manage Stock** tab
2. Tap the "Edit" button on any item in the list
3. The form pre-fills with the item's current data
4. Modify the fields as needed
5. Press "EDIT ITEM" to save changes

#### Deleting an Item

1. Navigate to the **Manage Stock** tab
2. Tap the "Delete" button on any item
3. The item is removed from the inventory

### Viewing Low Stock Items

1. Select the **Low Stock** tab from the dashboard
2. Items with stock quantity below 20 are highlighted in red
3. This helps identify items that need restocking

## Component Architecture

### App.jsx

The root component that registers the app and renders `HomeScreen`.

### HomeScreen.jsx

Main dashboard component managing three views via `useState`:

- **State: `view`** - Determines which screen is displayed (0, 1, or 2)
- **State: `data`** - Holds the inventory array with items containing `id`, `name`, `stock`, `unit`, and `dateAdded`
- Renders three toggleable sections based on the view state
- Filters data for the Low Stock view (`stock < 20`)

### AllItems.jsx

Simple component that renders `ItemDisplayComponent` with all items passed as a prop.

### ManageStock.jsx

Form component for adding and editing items. Props received from parent:

- `data` - Current inventory state
- `setData` - State setter for updating inventory
- Form fields: `itemName`, `itemStockAmount`, `itemStockUnit`
- `editState` - Toggles between ADD and EDIT mode
- Passes callback functions to `ItemDisplayComponent` for inline editing

### ItemDisplayComponent.jsx

Renders a `FlatList` of inventory items with the following features:

- **Two modes**: `view=0` (basic display) or `view=1` (with action buttons)
- **Visual styling**: Low stock items highlighted in red (`#ffadad`)
- **Action buttons**: Edit and Delete for each item
- **Edit flow**: Pre-fills form fields, sets edit state
- **Delete flow**: Filters item from data array

## Available Scripts

| Script                             | Description                      |
| ---------------------------------- | -------------------------------- |
| `npm start` / `yarn start`         | Start Metro development server   |
| `npm run android` / `yarn android` | Build and run on Android         |
| `npm run ios` / `yarn ios`         | Build and run on iOS             |
| `npm run lint` / `yarn lint`       | Run ESLint to check code quality |
| `npm test` / `yarn test`           | Run Jest unit tests              |

## Development

### Linting

```sh
npm run lint
```

Uses ESLint with `@react-native/eslint-config` configuration.

### Testing

```sh
npm test
```

Runs Jest with the React Native preset. Includes an existing test at `__tests__/App.test.tsx`.

### Code Formatting

```sh
npx prettier --write .
```

Uses Prettier with config: `arrowParens: 'avoid'`, `singleQuote: true`, `trailingComma: 'all'`.

## Configuration

### Environment Variables

No environment variables are required for this project. The application uses hardcoded sample data for demonstration purposes.

### Project Settings

- **App Name**: `practice1` (defined in `app.json`)
- **Display Name**: `practice1`
- **Minimum Node Version**: `>=18` (defined in `package.json`)

### Platform-Specific Notes

- Android: Build tools version 35.0.0, min SDK 24, target SDK 35
- iOS: Requires CocoaPods for native dependency resolution
- The app uses autolinking for React Native modules

## Screenshots

_(No screenshots available in the repository)_

## Learn More

- [React Native Documentation](https://reactnative.dev)
- [React Native Getting Started](https://reactnative.dev/docs/environment-setup)
- [@react-native-community/cli](https://github.com/react-native-community/cli)
