# Raw Data – Assignment 1: MetroTrace Lost and Found Management System

## 1. Overview

This folder preserves the synthetic dataset before cleaning. It contains 1,010 item rows, 10 stations and 772 claims.

## 2. Raw Data Contents

### Station Records

[stations.json](stations.json) lists the valid station codes S01 through S10. These codes provide the reference list for checking item locations.

### Item Records

[items.json](items.json) contains six groups of five field errors. These cover missing categories, inconsistent capitalisation and spaces, impossible dates, unknown station codes, invalid mark counts and numbers stored as text.

### Duplicate Identifiers

The final ten rows repeat I0031 through I0040. Compare the full documents before removing repeated records. Loading the raw array directly would cause duplicate key errors.

### Claim Records

[claims.json](claims.json) contains one document per attempt. Two claims for the same object can be valid when the first attempt was rejected.

## 3. Purpose

The raw files make it possible to distinguish accidental duplicate items from legitimate repeat claims.

## 4. Outcome

The audit identifies 40 affected rows. The [cleaning report](../../documentation/cleaning_log.md) explains how each issue was resolved.

[Assignment overview](../../README.md) | [Next stage · Validated collections](../../data/clean/README.md)

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025
