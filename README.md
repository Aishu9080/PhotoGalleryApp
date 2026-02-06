# 📸 Photo Gallery Selector App

## 📌 Overview
The **Photo Gallery Selector App** is an Android-focused mobile application that allows users to browse device photos in a smooth grid layout, select multiple images, and retrieve their URIs for media sharing purposes.  
The app is optimized for performance and supports modern Android permission requirements, including Android 13+ photo access.

---

## 🎯 Objective
Build a **multi-image selector media sharing feature** that enables users to efficiently browse, select, and manage multiple photos from their device gallery.

---

## ✨ Features
- 📂 Fetches photos directly from the device gallery
- 🟦 Displays images in a **3-column grid layout**
- ⚡ Efficient thumbnail loading for **smooth scrolling (100+ images)**
- ✅ Multi-image selection with **visual checkmarks**
- 🔢 Displays **selected image count** at the top
- 🔘 **Select All** and **Clear Selection** functionality
- 🔐 Handles Android storage permissions
- 📱 Supports **Android 13+ Photo Picker**
- 🔗 Retrieves selected images with their **URI references**

---

## 📋 Requirements Implemented
- Optimized `FlatList` for image rendering
- Efficient image loading to prevent lag
- Clean and responsive UI
- Proper permission handling flow
- Multi-selection state management

---

## 🛠 Tech Stack
- **React Native**
- **FlatList** for grid rendering
- **CameraRoll / MediaStore API**
- **React Native Permissions**
- **Android Photo Picker (API 33+)**

---

## 🔐 Permission Handling
- Android versions **below 13**: Uses `READ_EXTERNAL_STORAGE`
- Android **13 and above**: Uses `READ_MEDIA_IMAGES` or system Photo Picker
- Graceful permission request flow with fallback handling

---

## 📂 Selected Image Data
Selected images are stored and retrievable using:
- Image **URI**
- Selection state (checked / unchecked)

This allows seamless integration with sharing or upload features.

---

## 🚀 Installation & Run
```bash
npm install
npx react-native run-android
APK file: https://expo.dev/artifacts/eas/ffM6CTAQe8GVEKRHye8yEG.apk
