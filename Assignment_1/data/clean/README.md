# Clean Data – Assignment 1: MetroTrace Lost and Found Management System

## 1. Overview

This folder contains the validated JSON documents used by the MongoDB setup script.

## 2. Clean Data Contents

### Stations

[stations.json](stations.json) contains ten uniquely identified desks. Each item refers to one of these desks.

### Items

[items.json](items.json) contains 1,000 unique property tags. Each item includes a valid date, category, station code, colour and mark count between zero and three.

### Claims

[claims.json](claims.json) contains 772 attempts. Each attempt refers to an existing item and follows the previous event. No claim occurs after approval.

### Database Import

The [setup script](../../queries/01_setup.js) includes all three arrays. Running the script once is sufficient. Importing the files again would repeat existing identifiers.

## 3. Purpose

These files provide a consistent starting point for querying property records and checking claim histories.

## 4. Outcome

The 1,782 documents pass the generator's validation checks. All station and item references resolve successfully.

[Assignment overview](../../README.md) | [Next stage · Database design and validation](../../documentation/README.md)

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025
