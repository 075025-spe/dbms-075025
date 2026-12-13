# Data – Assignment 1: MetroTrace Lost and Found Management System

## 1. Overview

This folder contains synthetic records for a lost and found service at ten Delhi Metro stations. The station names are real. All items, claims and decisions are fictional.

## 2. Data Contents

### Dataset Generation

The [Python generator](../generate.py) uses seed 75025. It assigns weighted station and category choices to items logged from 1 July to 30 September 2026. The [project overview](../README.md) lists the exact weights.

### Claim History

An item receives up to two claim attempts, spaced 1 to 10 days apart. Each attempt has a 65% probability of approval. Approval ends the sequence.

### Raw Records

The [raw folder](raw/README.md) preserves the deliberately introduced errors. The [source register](source_register.json) holds the original descriptions of the first 30 items.

### Clean Records

The [clean folder](clean/README.md) contains separate JSON arrays for stations, items and claims.

## 3. Purpose

Keeping both versions allows a reviewer to trace each correction and reproduce the database from the same seed.

## 4. Outcome

The original 1,792 rows produce 1,782 documents after duplicate removal. The 30 field repairs preserve the affected items.

[Assignment overview](../README.md) | [Next stage · Raw data inspection](../data/raw/README.md)

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025
